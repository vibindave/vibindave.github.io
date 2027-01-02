"""Compare draft reporting minutes with dated source labels, without network access.

Pass one or more post JSON paths. An unmatched time calls for editorial review.
This cannot establish what a source said or whether an update was significant.
"""
import argparse
from datetime import datetime, timedelta, timezone
import json
from pathlib import Path
import re
from zoneinfo import ZoneInfo

IST = timezone(timedelta(hours=5, minutes=30))
ZONES = {"IST": IST, "GMT": timezone.utc, "UTC": timezone.utc,
         "Jerusalem time": ZoneInfo("Asia/Jerusalem"),
         "EST": timezone(timedelta(hours=-5)), "EDT": timezone(timedelta(hours=-4)),
         "Nicosia time": ZoneInfo("Asia/Nicosia"), "Beijing time": ZoneInfo("Asia/Shanghai")}
CLOCK = r"(?:[01]\d|2[0-3]):[0-5]\d"
SOURCE = re.compile(
    rf"^(\d{{1,2}} [A-Za-z]{{3}} \d{{4}}) · (?:Updated |Published )?"
    rf"({CLOCK}(?: and {CLOCK})*) ({'|'.join(map(re.escape, ZONES))})\b")


DAY = r"\d{1,2} [A-Za-z]{3}(?: \d{4})?"
CONVERSION = re.compile(
    rf"\s*(?:·|/|\()\s*(?:({DAY}), )?({CLOCK}(?: and {CLOCK})*) IST"
    rf"(?: on ({DAY}))?\)?(?: · .+)?")


def check_conversion(label, suffix, minutes):
    if not re.search(r"\bIST\b", suffix):
        return
    printed = CONVERSION.fullmatch(suffix)
    if not printed:
        raise ValueError(f"Review IST conversion format in {label!r}")
    before, clocks, after = printed.groups()
    for day in (before, after):
        if day:
            fmt = "%d %b %Y" if len(day.split()) == 3 else "%d %b"
            if any(t.strftime(fmt).lstrip("0") != day.lstrip("0") for t in minutes):
                raise ValueError(f"Review IST date in {label!r}")
    if clocks.split(" and ") != [t.strftime("%H:%M") for t in minutes]:
        raise ValueError(f"Review IST time in {label!r}")


def source_minutes(label):
    # Always derive the reporting minutes from the original clock.
    match = SOURCE.match(label)
    if not match:
        return
    date, clocks, zone = match.groups()
    tz = ZONES[zone]
    minutes = []
    for clock in clocks.split(" and "):
        local = datetime.strptime(f"{date} {clock}", "%d %b %Y %H:%M")
        minutes.append(local.replace(tzinfo=tz).astimezone(IST))
    check_conversion(label, label[match.end():], minutes)
    yield from minutes


def audit(post):
    if post["kind"] != "hourly":
        return 0
    start = datetime.fromisoformat(post["windowStart"].replace("Z", "+00:00")).astimezone(IST)
    for section in post["sections"]:
        clocks = re.findall(rf"\b({CLOCK})(?=(?: and {CLOCK})* IST\b)", section["timeLabel"])
        expected = {start.replace(minute=int(t[-2:])) for t in clocks if int(t[:2]) == start.hour}
        actual = {minute for s in section["sources"] for minute in source_minutes(s["dateLabel"])}
        if not expected or expected - actual:
            raise ValueError(f"{post['slug']}#{section['id']} review dated source labels for "
                             f"{section['timeLabel']!r}. Parsed IST times: {sorted(map(str, actual))}")
    return len(post["sections"])


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("posts", type=Path, nargs="+")
    files = parser.parse_args().posts
    count = sum(audit(json.loads(path.read_text(encoding="utf-8"))) for path in files)
    print(f"Matched reporting minutes to dated source labels for {count} hourly stories")
