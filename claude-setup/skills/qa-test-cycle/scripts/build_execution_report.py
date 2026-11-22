#!/usr/bin/env python3
"""Build a test execution report Excel workbook.

Usage: python build_execution_report.py <results.json> <output.xlsx>

Sheets: Summary, Results, Step Details, UI Deviations.
Pass rate = Passed / (Passed + Failed); Blocked, Manual and Not Executed
test cases are counted separately and excluded from the rate.
"""
import json
import sys
from collections import Counter
from datetime import date

from openpyxl import Workbook
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.utils import get_column_letter

TC_STATUSES = {"Passed", "Failed", "Blocked", "Manual", "Not Executed"}
STEP_STATUSES = {"Passed", "Failed", "Blocked", "Not Executed"}
HEADER_FILL = PatternFill("solid", fgColor="1F3864")
HEADER_FONT = Font(bold=True, color="FFFFFF")
FILLS = {
    "Passed": "C6EFCE", "Failed": "FFC7CE", "Blocked": "FFEB9C",
    "Manual": "DDEBF7", "Not Executed": "EDEDED",
    "High": "FFC7CE", "Medium": "FFEB9C", "Low": "EDEDED",
}
THIN = Side(style="thin", color="BFBFBF")
BORDER = Border(left=THIN, right=THIN, top=THIN, bottom=THIN)
WRAP = Alignment(wrap_text=True, vertical="top")


def validate(data):
    results = data.get("results") or []
    if not results:
        sys.exit("Error: no results")
    errors = []
    ids = Counter(r.get("id") for r in results)
    errors += [f"duplicate test case id {i}" for i, c in ids.items() if c > 1]
    for r in results:
        rid = r.get("id") or "?"
        if r.get("status") not in TC_STATUSES:
            errors.append(f"{rid}: status must be one of {sorted(TC_STATUSES)}")
        for n, s in enumerate(r.get("steps") or [], 1):
            if s.get("status") not in STEP_STATUSES:
                errors.append(f"{rid} step {n}: status must be one of {sorted(STEP_STATUSES)}")
        if r.get("status") == "Failed" and not any(
                s.get("status") == "Failed" for s in r.get("steps") or []):
            errors.append(f"{rid}: marked Failed but no step is Failed")
        if r.get("status") == "Passed" and any(
                s.get("status") != "Passed" for s in r.get("steps") or []):
            errors.append(f"{rid}: marked Passed but not every step Passed")
    if errors:
        sys.exit("Error: " + "; ".join(errors))


def table(ws, headers, rows, widths, status_cols=()):
    for c, h in enumerate(headers, 1):
        cell = ws.cell(row=1, column=c, value=h)
        cell.fill, cell.font, cell.border = HEADER_FILL, HEADER_FONT, BORDER
        cell.alignment = Alignment(wrap_text=True, vertical="center")
    for r, row in enumerate(rows, 2):
        for c, val in enumerate(row, 1):
            cell = ws.cell(row=r, column=c, value=val)
            cell.alignment, cell.border = WRAP, BORDER
            if c - 1 in status_cols and val in FILLS:
                cell.fill = PatternFill("solid", fgColor=FILLS[val])
    for c, w in enumerate(widths, 1):
        ws.column_dimensions[get_column_letter(c)].width = w
    ws.freeze_panes = "A2"
    ws.auto_filter.ref = f"A1:{get_column_letter(len(headers))}{len(rows) + 1}"


def main():
    if len(sys.argv) != 3:
        sys.exit("Usage: build_execution_report.py <results.json> <output.xlsx>")
    with open(sys.argv[1], encoding="utf-8") as f:
        data = json.load(f)
    validate(data)
    results = data["results"]
    devs = data.get("ui_deviations") or []
    ref = lambda r: r.get("key") or r["id"]

    counts = Counter(r["status"] for r in results)
    executed = counts["Passed"] + counts["Failed"]
    rate = f"{round(100 * counts['Passed'] / executed, 1)}%" if executed else "N/A"

    wb = Workbook()
    ws = wb.active
    ws.title = "Summary"
    ws["A1"] = "Test Execution Report"
    ws["A1"].font = Font(bold=True, size=14)
    story = f"{data.get('story_id', '')} – {data.get('story_title', '')}".strip(" –")
    info = [
        ("Story", story),
        ("Jira status at execution", data.get("jira_status", "")),
        ("Status override", data.get("status_override", "") or "None"),
        ("Environment", data.get("environment", "")),
        ("Build / version", data.get("build", "")),
        ("Executed by", data.get("executed_by", "")),
        ("Execution date", date.today().isoformat()),
        ("Figma design", data.get("figma", "") or "Not provided"),
        ("", ""),
        ("Total test cases", len(results)),
    ]
    info += [(s, counts[s]) for s in ("Passed", "Failed", "Blocked", "Manual", "Not Executed")]
    info += [("Pass rate (of executed)", rate), ("", ""), ("Results by test type", "")]
    by_type = {}
    for r in results:
        by_type.setdefault(r.get("type") or "Unspecified", Counter())[r["status"]] += 1
    for t, c in sorted(by_type.items()):
        info.append((f"  {t}", ", ".join(f"{k}: {v}" for k, v in c.items())))
    info += [("", ""), ("UI deviations", len(devs))]
    for i, (k, v) in enumerate(info, 3):
        ws.cell(row=i, column=1, value=k).font = Font(bold=True)
        cell = ws.cell(row=i, column=2, value=v)
        if k in FILLS:
            cell.fill = PatternFill("solid", fgColor=FILLS[k])
    ws.column_dimensions["A"].width = 28
    ws.column_dimensions["B"].width = 60

    rows = []
    for r in results:
        failed = [str(n) for n, s in enumerate(r.get("steps") or [], 1) if s.get("status") == "Failed"]
        rows.append([ref(r), r.get("title", ""), r.get("type", ""), r.get("priority", ""),
                     ", ".join(r.get("covers") or []), r.get("execution", ""), r["status"],
                     ", ".join(failed), r.get("notes", "")])
    table(wb.create_sheet("Results"),
          ["Test Case", "Title", "Type", "Priority", "Requirements", "Execution",
           "Status", "Failed Step(s)", "Notes"],
          rows, [14, 50, 13, 10, 16, 12, 13, 13, 45], status_cols=(6,))

    rows = []
    for r in results:
        for n, s in enumerate(r.get("steps") or [], 1):
            rows.append([ref(r), n, s.get("step", ""), s.get("expected", ""),
                         s.get("actual", ""), s["status"], s.get("evidence", "")])
    if not rows:
        rows = [["–", "", "No steps executed", "", "", "", ""]]
    table(wb.create_sheet("Step Details"),
          ["Test Case", "Step", "Action", "Expected Result", "Actual Result", "Status", "Evidence"],
          rows, [14, 6, 40, 40, 40, 13, 26], status_cols=(5,))

    rows = [[d.get("screen", ""), d.get("element", ""), d.get("expected", ""),
             d.get("actual", ""), d.get("severity", ""), d.get("evidence", "")] for d in devs]
    if not rows:
        note = "No deviations found" if data.get("figma") else "No Figma design provided"
        rows = [["–", "", note, "", "", ""]]
    table(wb.create_sheet("UI Deviations"),
          ["Screen", "Element", "Expected (Figma)", "Actual (App)", "Severity", "Evidence"],
          rows, [18, 22, 38, 38, 10, 26], status_cols=(4,))

    wb.save(sys.argv[2])
    print(f"Report written to {sys.argv[2]}: {len(results)} TCs – "
          + ", ".join(f"{k} {v}" for k, v in counts.items()) + f"; pass rate {rate}; "
          f"{len(devs)} UI deviations")


if __name__ == "__main__":
    main()
