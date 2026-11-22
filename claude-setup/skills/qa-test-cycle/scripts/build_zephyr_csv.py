#!/usr/bin/env python3
"""Build a Jira Zephyr import CSV from a JSON list of test cases.

Usage: python build_zephyr_csv.py <input.json> <output.csv>

Layout: one row per step. The first step row of each test case carries
Name, Precondition, Priority, Component and Labels; the remaining step rows
leave those columns empty. Step, Test Data and Expected Result are filled on
every row.
"""
import csv
import json
import sys

COLUMNS = ["Name", "Precondition", "Step", "Test Data", "Expected Result",
           "Priority", "Component", "Labels"]
PRIORITIES = {"Critical", "High", "Medium", "Low"}
MIN_STEPS, MAX_STEPS = 4, 8


def clean(value):
    return str(value).strip() if value is not None else ""


def validate(cases):
    errors = []
    seen = set()
    for i, tc in enumerate(cases, 1):
        title = clean(tc.get("title"))
        label = f"TC {i} ({title or 'no title'})"
        if not title:
            errors.append(f"{label}: missing title")
        elif title in seen:
            errors.append(f"{label}: duplicate title")
        seen.add(title)
        if not clean(tc.get("preconditions")):
            errors.append(f"{label}: missing preconditions")
        if clean(tc.get("priority")) not in PRIORITIES:
            errors.append(f"{label}: priority must be one of {sorted(PRIORITIES)}")
        if not clean(tc.get("component")):
            errors.append(f"{label}: missing component")
        steps = tc.get("steps") or []
        if not MIN_STEPS <= len(steps) <= MAX_STEPS:
            errors.append(f"{label}: has {len(steps)} steps, needs {MIN_STEPS}-{MAX_STEPS}")
        for n, step in enumerate(steps, 1):
            if not clean(step.get("action")):
                errors.append(f"{label} step {n}: missing action")
            if not clean(step.get("expected")):
                errors.append(f"{label} step {n}: missing expected result")
    return errors


def build_rows(cases):
    rows = []
    for tc in cases:
        for n, step in enumerate(tc["steps"]):
            first = n == 0
            rows.append({
                "Name": clean(tc["title"]) if first else "",
                "Precondition": clean(tc["preconditions"]) if first else "",
                "Step": clean(step.get("action")),
                "Test Data": clean(step.get("data")) or "N/A",
                "Expected Result": clean(step.get("expected")),
                "Priority": clean(tc["priority"]) if first else "",
                "Component": clean(tc["component"]) if first else "",
                "Labels": clean(tc.get("labels")) if first else "",
            })
    return rows


def main():
    if len(sys.argv) != 3:
        sys.exit("Usage: build_zephyr_csv.py <input.json> <output.csv>")
    with open(sys.argv[1], encoding="utf-8") as f:
        cases = json.load(f)
    if not isinstance(cases, list) or not cases:
        sys.exit("Input must be a non-empty JSON list of test cases")
    errors = validate(cases)
    if errors:
        print("Validation failed:")
        for e in errors:
            print(f"  - {e}")
        sys.exit(1)
    rows = build_rows(cases)
    with open(sys.argv[2], "w", encoding="utf-8-sig", newline="") as f:
        writer = csv.DictWriter(f, fieldnames=COLUMNS, quoting=csv.QUOTE_ALL)
        writer.writeheader()
        writer.writerows(rows)
    print(f"Wrote {len(cases)} test cases ({len(rows)} step rows) to {sys.argv[2]}")


if __name__ == "__main__":
    main()
