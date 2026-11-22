#!/usr/bin/env python3
"""Build a Requirements Traceability Matrix (RTM) Excel workbook.

Usage: python build_rtm.py <rtm.json> <output.xlsx>

Sheets: Summary, RTM, TC to Requirement, Gaps.
Coverage status is computed from test case links: Covered if at least one
test case covers the requirement, Not Covered otherwise. A requirement's
"status": "Partial" (with a "note") overrides Covered.
"""
import math
import json
import sys
from collections import Counter, OrderedDict
from datetime import date

from openpyxl import Workbook
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.utils import get_column_letter

HEADER_FILL = PatternFill("solid", fgColor="1F3864")
HEADER_FONT = Font(bold=True, color="FFFFFF")
STATUS_FILLS = {
    "Covered": PatternFill("solid", fgColor="C6EFCE"),
    "Partial": PatternFill("solid", fgColor="FFEB9C"),
    "Not Covered": PatternFill("solid", fgColor="FFC7CE"),
    "Orphan": PatternFill("solid", fgColor="FFC7CE"),
    "Open Gap": PatternFill("solid", fgColor="FFEB9C"),
    "Passed": PatternFill("solid", fgColor="C6EFCE"),
    "Failed": PatternFill("solid", fgColor="FFC7CE"),
    "Blocked": PatternFill("solid", fgColor="FFEB9C"),
    "In Progress": PatternFill("solid", fgColor="DDEBF7"),
}
THIN = Side(style="thin", color="BFBFBF")
BORDER = Border(left=THIN, right=THIN, top=THIN, bottom=THIN)
WRAP = Alignment(wrap_text=True, vertical="top")


def fail(msg):
    sys.exit(f"Error: {msg}")


def validate(data):
    reqs = data.get("requirements") or []
    tcs = data.get("test_cases") or []
    if not reqs:
        fail("no requirements")
    if not tcs:
        fail("no test cases")
    req_ids = [r.get("id") for r in reqs]
    tc_ids = [t.get("id") for t in tcs]
    for name, ids in (("requirement", req_ids), ("test case", tc_ids)):
        dupes = [i for i, c in Counter(ids).items() if c > 1]
        if dupes:
            fail(f"duplicate {name} ids: {dupes}")
        if None in ids or "" in ids:
            fail(f"a {name} is missing its id")
    known = set(req_ids)
    errors = []
    for t in tcs:
        for rid in t.get("covers") or []:
            if rid not in known:
                errors.append(f"{t['id']} covers unknown requirement {rid}")
    if errors:
        fail("; ".join(errors))


def execution_status(linked):
    """Roll up linked test case results (the optional "execution" field)."""
    results = [t.get("execution") for t in linked if t.get("execution")]
    if not linked or not results:
        return "Not Run"
    if "Failed" in results:
        return "Failed"
    if "Blocked" in results:
        return "Blocked"
    if len(results) == len(linked) and all(r == "Passed" for r in results):
        return "Passed"
    return "In Progress"


def write_table(ws, headers, rows, widths, status_col=None, start_row=1):
    for c, h in enumerate(headers, 1):
        cell = ws.cell(row=start_row, column=c, value=h)
        cell.fill, cell.font, cell.border = HEADER_FILL, HEADER_FONT, BORDER
        cell.alignment = Alignment(wrap_text=True, vertical="center")
    for r, row in enumerate(rows, start_row + 1):
        for c, val in enumerate(row, 1):
            cell = ws.cell(row=r, column=c, value=val)
            cell.alignment, cell.border = WRAP, BORDER
        if status_col is not None:
            fill = STATUS_FILLS.get(row[status_col])
            if fill:
                ws.cell(row=r, column=status_col + 1).fill = fill
    for c, w in enumerate(widths, 1):
        ws.column_dimensions[get_column_letter(c)].width = w
    ws.freeze_panes = ws.cell(row=start_row + 1, column=1)
    ws.auto_filter.ref = f"A{start_row}:{get_column_letter(len(headers))}{start_row + len(rows)}"


def fit_row_heights(wb, line_pt=15.0, pad_pt=4.0):
    """Set explicit row heights for wrapped text. Excel autofits on open, but viewers such as
    Jira's attachment preview do not, so without this the wrapped lines overlap the next row."""
    for ws in wb.worksheets:
        widths = {k: (v.width or 10) for k, v in ws.column_dimensions.items()}
        for row in ws.iter_rows():
            lines = 1
            for cell in row:
                if cell.value is None:
                    continue
                size = (cell.font.sz or 11) if cell.font else 11
                # characters that fit per line: column width is in "0"-widths of 11pt; be conservative
                per_line = max(1, int(widths.get(cell.column_letter, 10) * 11 / size * 0.9))
                text = str(cell.value)
                n = sum(max(1, math.ceil(len(part) / per_line)) for part in text.split("\n"))
                lines = max(lines, n)
            ws.row_dimensions[row[0].row].height = lines * line_pt + pad_pt


def main():
    if len(sys.argv) != 3:
        sys.exit("Usage: build_rtm.py <rtm.json> <output.xlsx>")
    with open(sys.argv[1], encoding="utf-8") as f:
        data = json.load(f)
    validate(data)

    reqs, tcs = data["requirements"], data["test_cases"]
    gaps = data.get("open_gaps") or []
    ref = {t["id"]: (t.get("key") or t["id"]) for t in tcs}

    links = OrderedDict((r["id"], []) for r in reqs)
    for t in tcs:
        for rid in t.get("covers") or []:
            links[rid].append(t)

    req_rows, status_counts = [], Counter()
    for r in reqs:
        linked = links[r["id"]]
        if not linked:
            status = "Not Covered"
        elif r.get("status") == "Partial":
            status = "Partial"
        else:
            status = "Covered"
        status_counts[status] += 1
        types = sorted({t.get("type", "") for t in linked if t.get("type")})
        req_rows.append([
            r["id"], r.get("text", ""), r.get("source", ""), r.get("priority", ""),
            ", ".join(ref[t["id"]] for t in linked), ", ".join(types), len(linked),
            status, r.get("note", ""), execution_status(linked),
        ])

    orphans = [t for t in tcs if not t.get("covers")]
    total = len(reqs)
    covered_pct = round(100 * (status_counts["Covered"] + status_counts["Partial"]) / total, 1)
    full_pct = round(100 * status_counts["Covered"] / total, 1)

    wb = Workbook()

    # Summary
    ws = wb.active
    ws.title = "Summary"
    ws["A1"] = "Requirements Traceability Matrix"
    ws["A1"].font = Font(bold=True, size=14)
    info = [
        ("Story", f"{data.get('story_id', '')} – {data.get('story_title', '')}".strip(" –")),
        ("Module", data.get("module", "")),
        ("Prepared by", data.get("prepared_by", "")),
        ("Date", date.today().isoformat()),
        ("", ""),
        ("Total requirements", total),
        ("Covered", status_counts["Covered"]),
        ("Partial", status_counts["Partial"]),
        ("Not Covered", status_counts["Not Covered"]),
        ("Coverage (any test)", f"{covered_pct}%"),
        ("Full coverage", f"{full_pct}%"),
        ("", ""),
        ("Total test cases", len(tcs)),
    ]
    for t_type, n in sorted(Counter(t.get("type") or "Unspecified" for t in tcs).items()):
        info.append((f"  {t_type}", n))
    info += [
        ("Orphan test cases", len(orphans)),
        ("Open gap-analysis items", len(gaps)),
        ("", ""),
        ("Verdict", "Full coverage confirmed" if status_counts["Covered"] == total and not orphans
         else "Coverage gaps exist – see Gaps sheet"),
    ]
    for i, (k, v) in enumerate(info, 3):
        ws.cell(row=i, column=1, value=k).font = Font(bold=True)
        ws.cell(row=i, column=2, value=v)
    ws.column_dimensions["A"].width = 28
    ws.column_dimensions["B"].width = 60

    # RTM
    ws = wb.create_sheet("RTM")
    write_table(ws,
                ["Req ID", "Requirement", "Source", "Priority", "Linked Test Cases",
                 "Test Types", "TC Count", "Coverage Status", "Notes", "Execution Status"],
                req_rows, [10, 50, 14, 10, 28, 22, 9, 15, 35, 16], status_col=7)
    for r in range(2, len(req_rows) + 2):
        fill = STATUS_FILLS.get(ws.cell(row=r, column=10).value)
        if fill:
            ws.cell(row=r, column=10).fill = fill

    # TC to Requirement
    ws = wb.create_sheet("TC to Requirement")
    tc_rows = [[ref[t["id"]], t.get("title", ""), t.get("type", ""), t.get("labels", ""),
                t.get("priority", ""), ", ".join(t.get("covers") or []),
                "Orphan" if not t.get("covers") else "Linked"] for t in tcs]
    write_table(ws, ["Test Case", "Title", "Type", "Labels", "Priority",
                     "Covers Requirements", "Link Status"],
                tc_rows, [14, 55, 14, 24, 10, 22, 12], status_col=6)

    # Gaps
    ws = wb.create_sheet("Gaps")
    gap_rows = [[r[0], "Requirement", r[1], r[7], r[3], r[8]]
                for r in req_rows if r[7] != "Covered"]
    gap_rows += [[ref[t["id"]], "Test case", t.get("title", ""), "Orphan", t.get("priority", ""),
                  "Not linked to any requirement"] for t in orphans]
    gap_rows += [[g.get("id", ""), "Gap analysis", g.get("text", ""), "Open Gap",
                  g.get("priority", ""), g.get("note", "Awaiting PO/BA answer")] for g in gaps]
    if not gap_rows:
        gap_rows = [["–", "–", "No coverage gaps identified", "", "", ""]]
    write_table(ws, ["ID", "Item Type", "Description", "Status", "Priority", "Notes"],
                gap_rows, [12, 14, 55, 14, 10, 35], status_col=3)

    fit_row_heights(wb)
    wb.save(sys.argv[2])
    print(f"RTM written to {sys.argv[2]}: {total} requirements "
          f"({status_counts['Covered']} covered, {status_counts['Partial']} partial, "
          f"{status_counts['Not Covered']} not covered), {len(tcs)} test cases, "
          f"{len(orphans)} orphans, {len(gaps)} open gaps")


if __name__ == "__main__":
    main()
