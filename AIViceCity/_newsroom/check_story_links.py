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
    for key in ("title", "summary", "category"):
        if story[key] not in visible:
            raise ValueError(f"{path}#{anchor} missing indexed {key}")


def main():
    catalog = json.loads((ROOT / "data/catalog.json").read_text(encoding="utf-8"))
    count = 0
    for month in catalog["archiveMonths"]:
        archive = ROOT / "data/archive" / (month + ".json")
        for entry in json.loads(archive.read_text(encoding="utf-8"))["entries"]:
            if entry["kind"] != "hourly":
                continue
            path = entry["path"]
            page = (ROOT / path / "index.html").read_text(encoding="utf-8")
            for story in entry["stories"]:
                check_story(page, story, path)
                count += 1
    print(f"Verified {count} hourly archive destinations")


if __name__ == "__main__":
    main()
