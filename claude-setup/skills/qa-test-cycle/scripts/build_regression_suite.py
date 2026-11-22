#!/usr/bin/env python3
"""Build risk-based regression suites from impact assessments.

Usage: python build_regression_suite.py <suite.json> <output.xlsx> [--catalog-out <catalog.json>]

Score = impact (direct 5, integration 3, shared 2, none 0)
      + priority (Critical 3, High 2, Medium 1, Low 0)
      + min(defects, 3) + 2 if last_result == Failed.
Smoke = core test cases. Defect Regression = test cases created from fixed bugs
("defect_regression": true) - always included, never deferred, in every regression.
Targeted = impacted, non-core test cases ranked into
Must (>= 8), Should (5-7), Could (< 5). With a budget, manual test cases are
taken Must -> Should -> Could; the rest are Deferred (Must is never deferred).
"""
import json
import sys
from collections import Counter, defaultdict
from datetime import date

from openpyxl import Workbook
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.utils import get_column_letter

IMPACT = {"direct": 5, "integration": 3, "shared": 2, "none": 0}
PRIORITY = {"Critical": 3, "High": 2, "Medium": 1, "Low": 0}
MUST, SHOULD = 8, 5
HEADER_FILL = PatternFill("solid", fgColor="1F3864")
HEADER_FONT = Font(bold=True, color="FFFFFF")
FILLS = {"Must Run": "FFC7CE", "Should Run": "FFEB9C", "Could Run": "DDEBF7",
         "Smoke": "C6EFCE", "Deferred": "EDEDED", "Defect Regression": "E4DFEC", "direct": "FFC7CE",
         "integration": "FFEB9C", "shared": "DDEBF7"}
THIN = Side(style="thin", color="BFBFBF")
BORDER = Border(left=THIN, right=THIN, top=THIN, bottom=THIN)
WRAP = Alignment(wrap_text=True, vertical="top")


def fail(msg):
    sys.exit(f"Error: {msg}")


def validate(data):
    tcs = data.get("test_cases") or []
    if not tcs:
        fail("no test cases")
    errors = []
    dupes = [k for k, c in Counter(t.get("key") for t in tcs).items() if c > 1]
    if dupes:
        errors.append(f"duplicate keys {dupes}")
    for t in tcs:
        k = t.get("key") or "?"
        if not t.get("key"):
            errors.append("a test case is missing its key")
        if t.get("impact", "none") not in IMPACT:
            errors.append(f"{k}: impact must be one of {list(IMPACT)}")
        if t.get("priority") and t["priority"] not in PRIORITY:
            errors.append(f"{k}: priority must be one of {list(PRIORITY)}")
        if t.get("impact", "none") != "none" and not t.get("reason"):
            errors.append(f"{k}: impacted test case needs a reason")
    if errors:
        fail("; ".join(errors))


def score(t):
    s = IMPACT[t.get("impact", "none")] + PRIORITY.get(t.get("priority", ""), 0)
    s += min(int(t.get("defects") or 0), 3)
    if t.get("last_result") == "Failed":
        s += 2
    return s


def table(ws, headers, rows, widths, fill_cols=()):
    for c, h in enumerate(headers, 1):
        cell = ws.cell(row=1, column=c, value=h)
        cell.fill, cell.font, cell.border = HEADER_FILL, HEADER_FONT, BORDER
        cell.alignment = Alignment(wrap_text=True, vertical="center")
    for r, row in enumerate(rows, 2):
        for c, val in enumerate(row, 1):
            cell = ws.cell(row=r, column=c, value=val)
            cell.alignment, cell.border = WRAP, BORDER
            if c - 1 in fill_cols and val in FILLS:
                cell.fill = PatternFill("solid", fgColor=FILLS[val])
    for c, w in enumerate(widths, 1):
        ws.column_dimensions[get_column_letter(c)].width = w
    ws.freeze_panes = "A2"
    if rows:
        ws.auto_filter.ref = f"A1:{get_column_letter(len(headers))}{len(rows) + 1}"


def grep_cmd(keys):
    """Word boundaries stop PROJ-T1 from also matching PROJ-T10."""
    return 'npx playwright test --grep "\\b(' + "|".join(keys) + ')\\b"'


def tc_row(t, tier):
    return [t["key"], t.get("title", ""), t.get("module", ""), t.get("priority", ""),
            tier, t["_score"], t.get("impact", "none"), t.get("reason", ""),
            "Yes" if t.get("automated") else "No", t.get("defects", 0) or 0,
            t.get("last_result", "")]


TC_HEADERS = ["Key", "Title", "Module", "Priority", "Tier", "Score", "Impact", "Reason",
              "Automated", "Recent Defects", "Last Result"]
TC_WIDTHS = [13, 45, 16, 10, 12, 7, 12, 45, 10, 9, 11]


def main():
    args = sys.argv[1:]
    catalog_out = None
    if "--catalog-out" in args:
        i = args.index("--catalog-out")
        catalog_out = args[i + 1]
        del args[i:i + 2]
    if len(args) != 2:
        sys.exit("Usage: build_regression_suite.py <suite.json> <output.xlsx> [--catalog-out <catalog.json>]")
    with open(args[0], encoding="utf-8") as f:
        data = json.load(f)
    validate(data)

    tcs = data["test_cases"]
    for t in tcs:
        t["_score"] = score(t)
    by_score = lambda t: (-t["_score"], t["key"])

    smoke = sorted([t for t in tcs if t.get("core")], key=by_score)
    defect_reg = sorted([t for t in tcs if not t.get("core") and t.get("defect_regression")], key=by_score)
    rest = [t for t in tcs if not t.get("core") and not t.get("defect_regression")]
    impacted = sorted([t for t in rest if t.get("impact", "none") != "none"], key=by_score)
    not_selected = sorted([t for t in rest if t.get("impact", "none") == "none"],
                          key=lambda t: (t.get("module", ""), t["key"]))
    for t in defect_reg:
        t["_tier"] = "Defect Regression"
    for t in impacted:
        t["_tier"] = "Must Run" if t["_score"] >= MUST else "Should Run" if t["_score"] >= SHOULD else "Could Run"
    for t in smoke:
        t["_tier"] = "Smoke"

    mins = float(data.get("minutes_per_manual_tc") or 10)
    budget = data.get("budget_hours")
    manual_min = lambda ts: sum(mins for t in ts if not t.get("automated"))
    used = (manual_min(smoke) + manual_min(defect_reg)
            + manual_min([t for t in impacted if t["_tier"] == "Must Run"]))
    selected, deferred = [], []
    for t in impacted:
        if budget is None or t["_tier"] == "Must Run" or t.get("automated"):
            selected.append(t)
        elif used + mins <= float(budget) * 60:
            selected.append(t)
            used += mins
        else:
            deferred.append(t)
    over_budget = budget is not None and used > float(budget) * 60

    run_all = smoke + defect_reg + selected
    auto = [t for t in run_all if t.get("automated")]
    manual = [t for t in run_all if not t.get("automated")]
    tiers = Counter(t["_tier"] for t in run_all)

    wb = Workbook()
    ws = wb.active
    ws.title = "Summary"
    ws["A1"] = "Regression Suite"
    ws["A1"].font = Font(bold=True, size=14)
    info = [
        ("Release", data.get("release", "")), ("Project", data.get("project", "")),
        ("Prepared on", date.today().isoformat()),
        ("Stories/bugs in scope", len(data.get("scope") or [])),
        ("Changed areas", ", ".join(a.get("area", "") for a in data.get("changed_areas") or [])),
        ("", ""), ("Test cases in repository", len(tcs)),
        ("Smoke", tiers["Smoke"]), ("Defect Regression", tiers["Defect Regression"]),
        ("Must Run", tiers["Must Run"]),
        ("Should Run", tiers["Should Run"]), ("Could Run", tiers["Could Run"]),
        ("Deferred (over budget)", len(deferred)), ("Not selected (no impact)", len(not_selected)),
        ("", ""), ("Selected total", len(run_all)), ("  Automated", len(auto)), ("  Manual", len(manual)),
        ("Estimated manual effort", f"{round(manual_min(run_all) / 60, 1)} h at {mins:g} min/TC"),
        ("Manual budget", f"{budget} h" if budget is not None else "Not set"),
    ]
    if over_budget:
        info.append(("Budget warning", "Smoke + Defect Regression + Must Run alone exceed the budget"))
    for i, (k, v) in enumerate(info, 3):
        ws.cell(row=i, column=1, value=k).font = Font(bold=True)
        cell = ws.cell(row=i, column=2, value=v)
        if k in FILLS:
            cell.fill = PatternFill("solid", fgColor=FILLS[k])
        if k == "Budget warning":
            cell.fill = PatternFill("solid", fgColor="FFC7CE")
    ws.column_dimensions["A"].width = 28
    ws.column_dimensions["B"].width = 70

    area_rows = [[a.get("area", ""), a.get("kind", ""), a.get("evidence", ""),
                  sum(1 for t in run_all if t.get("module") == a.get("area"))]
                 for a in data.get("changed_areas") or []]
    for s in data.get("scope") or []:
        area_rows.append([s.get("key", ""), s.get("type", "Story"), s.get("summary", ""),
                          ", ".join(s.get("components") or [])])
    table(wb.create_sheet("Impact Analysis"),
          ["Area / Issue", "Impact Kind / Type", "Evidence / Summary", "Selected TCs / Components"],
          area_rows, [22, 18, 60, 22], fill_cols=(1,))

    table(wb.create_sheet("Smoke"), TC_HEADERS, [tc_row(t, "Smoke") for t in smoke],
          TC_WIDTHS, fill_cols=(4, 6))
    dr_headers = TC_HEADERS[:7] + ["Source Bug"] + TC_HEADERS[8:]
    table(wb.create_sheet("Defect Regression"), dr_headers,
          [tc_row(t, "Defect Regression")[:7] + [t.get("source_bug", "")] + tc_row(t, "")[8:]
           for t in defect_reg], TC_WIDTHS, fill_cols=(4,))
    table(wb.create_sheet("Targeted Regression"), TC_HEADERS,
          [tc_row(t, t["_tier"]) for t in selected], TC_WIDTHS, fill_cols=(4, 6))
    table(wb.create_sheet("Deferred"), TC_HEADERS,
          [tc_row(t, "Deferred") for t in deferred], TC_WIDTHS, fill_cols=(4, 6))
    table(wb.create_sheet("Not Selected"), TC_HEADERS,
          [tc_row(t, "Not Selected") for t in not_selected], TC_WIDTHS)

    modules = defaultdict(list)
    for t in tcs:
        modules[t.get("module") or "Unassigned"].append(t)
    mod_rows = []
    for m in sorted(modules):
        ts = modules[m]
        mod_rows.append([m, f"@reg-{m.lower().replace(' ', '-')}", len(ts),
                         sum(1 for t in ts if t.get("core")),
                         sum(1 for t in ts if t.get("automated")),
                         ", ".join(t["key"] for t in sorted(ts, key=lambda t: t["key"]))])
    table(wb.create_sheet("Module Sets"),
          ["Module", "Playwright Tag", "Test Cases", "Core", "Automated", "Keys"],
          mod_rows, [20, 22, 11, 8, 11, 70])

    plan = [
        ["1. Smoke (automated)", len([t for t in smoke if t.get("automated")]),
         grep_cmd([t["key"] for t in smoke if t.get("automated")])
         if any(t.get("automated") for t in smoke) else "–"],
        ["1. Smoke (manual)", len([t for t in smoke if not t.get("automated")]),
         ", ".join(t["key"] for t in smoke if not t.get("automated")) or "–"],
        ["2. Defect regression (automated)", len([t for t in defect_reg if t.get("automated")]),
         grep_cmd([t["key"] for t in defect_reg if t.get("automated")])
         if any(t.get("automated") for t in defect_reg) else "–"],
        ["2. Defect regression (manual)", len([t for t in defect_reg if not t.get("automated")]),
         ", ".join(t["key"] for t in defect_reg if not t.get("automated")) or "–"],
        ["3. Targeted (automated)", len([t for t in selected if t.get("automated")]),
         grep_cmd([t["key"] for t in selected if t.get("automated")])
         if any(t.get("automated") for t in selected) else "–"],
    ]
    for tier in ("Must Run", "Should Run", "Could Run"):
        keys = [t["key"] for t in selected if t["_tier"] == tier and not t.get("automated")]
        plan.append([f"3. Targeted manual – {tier}", len(keys), ", ".join(keys) or "–"])
    plan.append(["Stop rule", "", "If Smoke fails, stop and report before running the rest"])
    table(wb.create_sheet("Run Plan"), ["Run", "Count", "Command / Keys for Zephyr test cycle"],
          plan, [30, 8, 100])

    wb.save(args[1])

    if catalog_out:
        today = date.today().isoformat()
        catalog = {
            "project": data.get("project", ""),
            "updated": today,
            "module_dependencies": data.get("module_dependencies") or {},
            "test_cases": [],
        }
        selected_keys = {t["key"]: t["_tier"] for t in run_all}
        for t in tcs:
            entry = {k: v for k, v in t.items()
                     if not k.startswith("_") and k not in ("impact", "reason")}
            history = list(t.get("history") or [])
            if t["key"] in selected_keys:
                history.append({"release": data.get("release", ""), "date": today,
                                "tier": selected_keys[t["key"]]})
            entry["history"] = history[-10:]
            catalog["test_cases"].append(entry)
        with open(catalog_out, "w", encoding="utf-8") as f:
            json.dump(catalog, f, ensure_ascii=False, indent=2)

    print(f"Suite written to {args[1]}: smoke {tiers['Smoke']}, must {tiers['Must Run']}, "
          f"defect regression {tiers['Defect Regression']}, should {tiers['Should Run']}, could {tiers['Could Run']}, deferred {len(deferred)}, "
          f"not selected {len(not_selected)}; manual {round(manual_min(run_all) / 60, 1)} h"
          + (" – OVER BUDGET" if over_budget else "")
          + (f"; catalog written to {catalog_out}" if catalog_out else ""))


if __name__ == "__main__":
    main()
