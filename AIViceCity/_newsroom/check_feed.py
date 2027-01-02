"""Audit RSS against the catalog and archived URLs. No network required."""
import argparse
from datetime import datetime
from email.utils import parsedate_to_datetime
import json
from pathlib import Path
from xml.etree import ElementTree as ET

ROOT = Path(__file__).resolve().parents[1]
BASE = "https://vibindave.github.io/AIViceCity/"


def require(ok, detail):
    if not ok:
        raise ValueError(detail)


def check_catalog(catalog, archived, sitemap):
    paths = {BASE + e["path"] for e in archived}
    require(len(paths) == len(archived), "Duplicate archive path")
    require(paths <= sitemap, f"Archived URLs missing from sitemap: {paths - sitemap}")
    # Compare with uncapped monthly records. A feed and a truncated catalog
    # can agree with each other even when a recent story is missing.
    ordered = sorted(archived, key=lambda e: datetime.fromisoformat(e["published"]), reverse=True)
    for bucket, limit in (("editions", 48), ("features", 12)):
        expected = [e for e in ordered if (e["kind"] in {"launch", "hourly"}) == (bucket == "editions")]
        require(catalog[bucket] == expected[:limit], f"Check catalog {bucket} against monthly archives")
    return paths


def check(root, previous=None):
    catalog = json.loads((root / "data/catalog.json").read_text(encoding="utf-8"))
    entries = catalog["editions"] + catalog["features"]
    entries.sort(key=lambda e: datetime.fromisoformat(e["published"]), reverse=True)
    archived = []
    for month in catalog["archiveMonths"]:
        data = json.loads((root / "data/archive" / (month + ".json")).read_text(encoding="utf-8"))
        archived.extend(data["entries"])
    sitemap = {e.text for e in ET.parse(root / "sitemap.xml").findall(".//{*}loc")}
    archive = check_catalog(catalog, archived, sitemap)
    items = ET.parse(root / "feed.xml").findall("./channel/item")
    require(len(items) == min(50, len(entries)), "Unexpected RSS length")
    current = set()
    for item, entry in zip(items, entries):
        url = BASE + entry["path"]
        require(url not in current and url in archive and url in sitemap, url)
        current.add(url)
        title = entry["title"]
        summary = entry["summary"]
        if entry["kind"] == "satire":
            title = "Satire · Fiction — " + title
            require("fiction" in entry["category"].lower(), url)
        if entry["kind"] == "hourly":
            summary += " Coverage · " + entry["window"] + "."
        for field, value in {"title": title, "link": url, "guid": url, "description": summary,
                             "category": entry["category"]}.items():
            require(item.findtext(field) == value, f"Check {field} or order for {url}")
        require(parsedate_to_datetime(item.findtext("pubDate")) ==
                datetime.fromisoformat(entry["published"]), f"Check date for {url}")
    if previous:
        old = ET.parse(previous).findall("./channel/item")
        for item in old:
            url = item.findtext("link")
            require(url in archive and url in sitemap, f"Lost previous permalink {url}")
            if url not in current:
                print("Left feed, retained in archive and sitemap:", url)
    print("Verified RSS entries:", len(items))


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--previous", type=Path, help="Optional pre-publication feed.xml copy")
    check(ROOT, parser.parse_args().previous)
