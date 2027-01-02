"""Check the static destinations of hourly archive results. Run after publishing."""
import json
import re
from html import unescape
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]


def check_story(page, story, path):
    anchor = story["id"]
    sections = re.findall(r'<section id="' + re.escape(anchor) + r'">(.*?)</section>', page, re.S)
    if len(sections) != 1:
        raise ValueError(f"{path}#{anchor} has {len(sections)} matching sections")
    visible = unescape(re.sub(r"<[^>]+>", " ", sections[0]))
    for key in ("title", "summary", "category", "timeLabel"):
        if story.get(key, "") not in visible:
            raise ValueError(f"{path}#{anchor} missing indexed {key}")


def check_guides(page, path, explainers):
    # Check the published link, even if its original JSON has since changed.
    label = "<strong>Related explainer</strong>"
    links = re.findall(re.escape(label) + r' · <a href="([^"]+)">', page)
    if len(links) != page.count(label):
        raise ValueError(f"{path} has a malformed related explainer link")
    for href in links:
        match = re.fullmatch(r"\.\./([a-z0-9-]+)/#([a-z0-9-]+)", href)
        if not match or f"posts/{match[1]}/" not in explainers:
            raise ValueError(f"{path} links to an invalid explainer: {href}")
        target = ROOT / "posts" / match[1] / "index.html"
        if not target.is_file() or target.read_text(encoding="utf-8").count(f'<section id="{match[2]}">') != 1:
            raise ValueError(f"{path} needs one matching guide section: {href}")
    return len(links)


def main():
    catalog = json.loads((ROOT / "data/catalog.json").read_text(encoding="utf-8"))
    entries = []
    for month in catalog["archiveMonths"]:
        archive = ROOT / "data/archive" / (month + ".json")
        entries.extend(json.loads(archive.read_text(encoding="utf-8"))["entries"])
    # An older edition can point to an explainer in another publication month.
    explainers = {e["path"] for e in entries if e["kind"] == "explainer"}
    hourly = {e["path"]: e for e in entries if e["kind"] == "hourly"}
    count = guides = prior_links = 0
    for entry in entries:
        if entry["kind"] != "hourly":
            continue
        path = entry["path"]
        page = (ROOT / path / "index.html").read_text(encoding="utf-8")
        guides += check_guides(page, path, explainers)
        marker = "<strong>Earlier coverage</strong>"
        links = re.findall(re.escape(marker) + r' · ([^<]+)<br><a href="\.\./([a-z0-9-]+)/#([a-z0-9-]+)">', page)
        if len(links) != page.count(marker):
            raise ValueError(f"{path} malformed earlier coverage link")
        for window, slug, anchor in links:
            prior = hourly.get(f"posts/{slug}/")
            if (not prior or prior["window"] != unescape(window) or prior["path"] >= path
                    or not any(s["id"] == anchor for s in prior["stories"])):
                raise ValueError(f"{path} invalid earlier story {slug}#{anchor}")
            prior_links += 1
        for story in entry["stories"]:
            check_story(page, story, path)
            count += 1
    print(f"Verified {count} hourly archive destinations, {guides} related guide links and {prior_links} earlier coverage link(s)")


if __name__ == "__main__":
    main()
