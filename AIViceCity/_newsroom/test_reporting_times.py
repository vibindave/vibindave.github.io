"""Run with python3 AIViceCity/_newsroom/test_reporting_times.py."""
import unittest
from check_reporting_times import source_minutes


class PrintedTimes(unittest.TestCase):
    def test_optional_conversion(self):
        for label in ("2 Jan 2027 · 07:10 IST", "2 Jan 2027 · 03:40 Jerusalem time",
                      "2 Jul 2027 · 04:40 Jerusalem time · 07:10 IST",
                      "2 Jan 2027 · 01:40 UTC (07:10 IST)"):
            with self.subTest(label=label):
                self.assertEqual([m.strftime("%H:%M") for m in source_minutes(label)], ["07:10"])

    def test_year_rollover(self):
        for suffix in (" · 01 Jan 2027, 01:07 IST", " / 01:07 IST on 1 Jan"):
            label = "31 Dec 2026 · 14:37 EST" + suffix
            self.assertEqual(next(source_minutes(label)).isoformat(), "2027-01-01T01:07:00+05:30")

    def test_inconsistent_labels(self):
        for label in ("2 Jan 2027 · 03:40 Jerusalem time · 07:11 IST",
                      "31 Dec 2026 · 14:37 EST / 01:07 IST on 31 Dec",
                      "31 Dec 2026 · 14:37 EST · 1 Jan 2026, 01:07 IST",
                      "1 Jan 2027 · 17:30 and 17:34 EST · 2 Jan, 04:04 and 04:00 IST",
                      "1 Jan 2027 · 17:30 and 17:34 EST · 2 Jan, 04:00 IST",
                      "2 Jan 2027 · 01:40 UTC · 27:10 IST"):
            with self.subTest(label=label), self.assertRaises(ValueError):
                list(source_minutes(label))


if __name__ == "__main__":
    unittest.main()
