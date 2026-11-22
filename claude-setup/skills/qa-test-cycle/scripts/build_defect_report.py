#!/usr/bin/env python3
"""Build a release Defect Summary Report (Excel, with charts).

Usage: python build_defect_report.py <defects.json> <output.xlsx>

Input: the release's bugs plus earlier releases' bugs for trends (see
references/defect-summary-report.md for the format). All metrics are computed
here so the numbers are consistent and reproducible.
"""
import json
import statistics
import sys
from collections import Counter, defaultdict
from datetime import date, datetime

from openpyxl import Workbook
from openpyxl.chart import BarChart, LineChart, Reference
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.utils import get_column_letter

# The report uses a four-level severity scale. Jira values are mapped onto it; the original
# value is kept in the Defect List. A "severity_map" in the input overrides these defaults.
SEVERITY_ORDER = ["Critical", "High", "Medium", "Low", "Not set"]
DEFAULT_SEVERITY_MAP = {
    "blocker": "Critical", "critical": "Critical", "highest": "Critical", "s1": "Critical", "1": "Critical",
    "major": "High", "high": "High", "s2": "High", "2": "High",
    "medium": "Medium", "moderate": "Medium", "normal": "Medium", "minor": "Medium", "s3": "Medium", "3": "Medium",
    "low": "Low", "trivial": "Low", "lowest": "Low", "cosmetic": "Low", "s4": "Low", "4": "Low",
}
PRIORITY_ORDER = ["Highest", "Critical", "High", "Medium", "Low", "Lowest", "Not set"]
HIGH_SEVERITY = {"Critical", "High"}
REJECTED = {"won't do", "won't fix", "not a bug", "duplicate", "cannot reproduce", "invalid",
            "works as designed", "rejected", "declined"}
CATEGORY_LABELS = [("security", "Security"), ("performance", "Performance"), ("api", "API"),
                   ("db", "Database"), ("database", "Database"), ("data", "Database"),
                   ("ui", "UI"), ("usability", "Usability"), ("ux", "Usability"),
                   ("functional", "Functional"), ("integration", "Integration"),
                   ("localization", "Localization"), ("rtl", "Localization")]
ENV_LABELS = {"production": "Production", "prod": "Production", "uat": "UAT", "staging": "Staging",
              "qa": "QA", "test": "QA", "dev": "Development"}
HEADER_FILL = PatternFill("solid", fgColor="1F3864")
HEADER_FONT = Font(bold=True, color="FFFFFF")
GOOD, BAD, NEUTRAL = "C6EFCE", "FFC7CE", "EDEDED"
SEV_FILL = {"Critical": "FF7C80", "High": "F8CBAD", "Medium": "FFEB9C", "Low": "EDEDED"}
THIN = Side(style="thin", color="BFBFBF")
BORDER = Border(left=THIN, right=THIN, top=THIN, bottom=THIN)
WRAP = Alignment(wrap_text=True, vertical="top")


def d(s):
    if not s:
        return None
    return datetime.fromisoformat(str(s)[:10]).date()


def ordered(values, order):
    known = [v for v in order if v in values]
    return known + sorted(v for v in values if v not in order)


SEVERITY_MAP = dict(DEFAULT_SEVERITY_MAP)


def levels(present):
    """All four levels always (so releases compare like for like), plus Not set if used."""
    return SEVERITY_ORDER[:-1] + (["Not set"] if "Not set" in present else [])
UNMAPPED = set()


def map_severity(raw):
    if not raw:
        return "Not set"
    mapped = SEVERITY_MAP.get(str(raw).strip().lower())
    if not mapped:
        UNMAPPED.add(raw)
        return "Not set"
    return mapped


def normalize(b, release):
    b = dict(b)
    b["jira_severity"] = b.get("severity") or ""
    b["severity"] = map_severity(b.get("severity"))
    b["priority"] = b.get("priority") or "Not set"
    labels = [l.lower() for l in b.get("labels") or []]
    if not b.get("category"):
        b["category"] = next((name for key, name in CATEGORY_LABELS if key in labels), "Uncategorized")
    if not b.get("environment"):
        b["environment"] = next((ENV_LABELS[l] for l in labels if l in ENV_LABELS), "Not set")
    b["components"] = b.get("components") or ["No component"]
    b["rejected"] = (b.get("resolution") or "").strip().lower() in REJECTED
    b["open"] = (b.get("status_category") or "").lower() != "done"
    # Escaped = found in production, or reported after the release against it as the affected
    # version. Bugs logged after the planned date during stabilization are not escapes.
    rel_date = d(release.get("release_date"))
    after_release = bool(rel_date and d(b.get("created")) and d(b.get("created")) > rel_date)
    b["escaped"] = b["environment"] == "Production" or (
        after_release and release.get("name") in (b.get("affects_versions") or []))
    c, r = d(b.get("created")), d(b.get("resolved"))
    b["resolution_days"] = (r - c).days if c and r and not b["open"] else None
    b["reopened"] = int(b.get("reopen_count") or 0) > 0
    return b


def metrics(bugs, release, as_of):
    valid = [b for b in bugs if not b["rejected"]]
    resolved = [b for b in valid if not b["open"]]
    days = [b["resolution_days"] for b in resolved if b["resolution_days"] is not None]
    stories = release.get("stories") or 0
    escaped = sum(b["escaped"] for b in valid)
    return {
        "Total reported": len(bugs),
        "Valid defects": len(valid),
        "High severity (Critical/High)": sum(b["severity"] in HIGH_SEVERITY for b in valid),
        "Open": sum(b["open"] for b in valid),
        "Open high severity": sum(b["open"] and b["severity"] in HIGH_SEVERITY for b in valid),
        "Escaped to production": escaped,
        "Defect removal efficiency %": round(100 * (len(valid) - escaped) / len(valid), 1) if valid else None,
        "Defect density (per story)": round(len(valid) / stories, 2) if stories else None,
        "Reopen rate %": round(100 * sum(b["reopened"] for b in resolved) / len(resolved), 1) if resolved else None,
        "Rejection rate %": round(100 * sum(b["rejected"] for b in bugs) / len(bugs), 1) if bugs else None,
        "Avg resolution days": round(statistics.mean(days), 1) if days else None,
        "Median resolution days": round(statistics.median(days), 1) if days else None,
    }


HIGHER_IS_BETTER = {"Defect removal efficiency %"}
NO_DIRECTION = {"Total reported"}


def header(ws, row, headers, widths=None):
    for c, h in enumerate(headers, 1):
        cell = ws.cell(row=row, column=c, value=h)
        cell.fill, cell.font, cell.border = HEADER_FILL, HEADER_FONT, BORDER
        cell.alignment = Alignment(wrap_text=True, vertical="center")
    if widths:
        for c, w in enumerate(widths, 1):
            ws.column_dimensions[get_column_letter(c)].width = max(ws.column_dimensions[get_column_letter(c)].width or 0, w)


def put(ws, row, values, fills=None):
    for c, v in enumerate(values, 1):
        cell = ws.cell(row=row, column=c, value=v)
        cell.border, cell.alignment = BORDER, WRAP
        if fills and fills.get(c):
            cell.fill = PatternFill("solid", fgColor=fills[c])


SERIES_COLORS = {"Critical": "C00000", "High": "ED7D31", "Medium": "FFC000", "Low": "A6A6A6",
                 "Not set": "D9D9D9"}


def style_axes(ch):
    ch.y_axis.scaling.min = 0          # never exaggerate differences
    ch.x_axis.delete = False           # keep axes visible in Excel
    ch.y_axis.delete = False


def bar(ws, title, data_ref, cats_ref, anchor, stacked=False, y_title="Defects", width=16, height=8,
        severity_colors=False, point_names=None):
    ch = BarChart()
    ch.type = "col"
    ch.title, ch.y_axis.title = title, y_title
    if stacked:
        ch.grouping, ch.overlap = "stacked", 100
    ch.add_data(data_ref, titles_from_data=True)
    ch.set_categories(cats_ref)
    style_axes(ch)
    if severity_colors:
        for sr in ch.series:
            name = sr.tx.strRef.f if sr.tx and sr.tx.strRef else ""
            label = ws[name.split("!")[-1].replace("$", "")].value if name else None
            if label in SERIES_COLORS:
                sr.graphicalProperties.solidFill = SERIES_COLORS[label]
    if point_names:  # one series, colour each bar by its severity
        from openpyxl.chart.marker import DataPoint
        for i, nm in enumerate(point_names):
            pt = DataPoint(idx=i)
            pt.graphicalProperties.solidFill = SERIES_COLORS.get(nm, "4472C4")
            ch.series[0].dPt.append(pt)
        ch.legend = None
    ch.width, ch.height = width, height
    ws.add_chart(ch, anchor)


def main():
    if len(sys.argv) != 3:
        sys.exit("Usage: build_defect_report.py <defects.json> <output.xlsx>")
    with open(sys.argv[1], encoding="utf-8") as f:
        data = json.load(f)
    release = data.get("release") or {}
    if not release.get("name"):
        sys.exit("Error: release.name is required")
    as_of = d(data.get("as_of")) or date.today()
    for k, v in (data.get("severity_map") or {}).items():
        if v not in SEVERITY_ORDER[:-1]:
            sys.exit(f"Error: severity_map value for {k!r} must be one of {SEVERITY_ORDER[:-1]}")
        SEVERITY_MAP[str(k).strip().lower()] = v
    bugs = [normalize(b, release) for b in data.get("bugs") or []]
    keys = Counter(b.get("key") for b in bugs)
    if any(c > 1 for c in keys.values()):
        sys.exit(f"Error: duplicate bug keys {[k for k, c in keys.items() if c > 1]}")
    prev = []
    for p in data.get("previous_releases") or []:
        pb = [normalize(b, p) for b in p.get("bugs") or []]
        prev.append((p, pb))
    prev.sort(key=lambda x: (x[0].get("release_date") or "", x[0].get("name", "")))
    cur = metrics(bugs, release, as_of)
    valid = [b for b in bugs if not b["rejected"]]

    wb = Workbook()

    # ---------- Summary ----------
    ws = wb.active
    ws.title = "Summary"
    ws["A1"] = f"Defect Summary Report — Release {release['name']}"
    ws["A1"].font = Font(bold=True, size=14)
    info = [("Team", data.get("team", "")), ("Project", data.get("project", "")),
            ("Release period", f"{release.get('start', '?')} → {release.get('release_date', '?')}"),
            ("Stories in release", release.get("stories", "")), ("Data as of", as_of.isoformat()),
            ("Scope (JQL)", data.get("jql", ""))]
    for i, (k, v) in enumerate(info, 3):
        ws.cell(row=i, column=1, value=k).font = Font(bold=True)
        ws.cell(row=i, column=2, value=v)
    r = 3 + len(info) + 1
    last = prev[-1] if prev else None
    last_m = metrics(last[1], last[0], as_of) if last else {}
    header(ws, r, ["Metric", f"Release {release['name']}",
                   f"Release {last[0]['name']}" if last else "Previous release", "Change"])
    for k, v in cur.items():
        r += 1
        pv = last_m.get(k)
        change, fill = "", None
        if isinstance(v, (int, float)) and isinstance(pv, (int, float)):
            diff = round(v - pv, 2)
            change = f"{'+' if diff > 0 else ''}{diff}"
            if diff and k not in NO_DIRECTION:
                better = diff > 0 if k in HIGHER_IS_BETTER else diff < 0
                fill = GOOD if better else BAD
        put(ws, r, [k, v if v is not None else "N/A", pv if pv is not None else "N/A", change],
            {4: fill} if fill else None)
    for col, w in zip("ABCD", (40, 18, 18, 12)):
        ws.column_dimensions[col].width = w

    # severity counts table + chart on summary
    sev_counts = Counter(b["severity"] for b in valid)
    r += 2
    sev_top = r
    header(ws, r, ["Severity", "Valid defects"])
    for s in levels(set(sev_counts)):
        r += 1
        put(ws, r, [s, sev_counts[s]], {1: SEV_FILL.get(s)})
    if sev_counts:
        bar(ws, "Defects by severity", Reference(ws, min_col=2, min_row=sev_top, max_row=r),
            Reference(ws, min_col=1, min_row=sev_top + 1, max_row=r), f"F{3 + len(info) + 1}",
            point_names=levels(set(sev_counts)))

    # ---------- Severity x Priority ----------
    ws = wb.create_sheet("Severity x Priority")
    sevs = levels({b["severity"] for b in valid})
    pris = ordered({b["priority"] for b in valid}, PRIORITY_ORDER)
    grid = Counter((b["severity"], b["priority"]) for b in valid)
    header(ws, 1, ["Severity \\ Priority"] + pris + ["Total"], [20] + [11] * (len(pris) + 1))
    for i, s in enumerate(sevs, 2):
        row = [s] + [grid[(s, p)] or "" for p in pris] + [sum(grid[(s, p)] for p in pris)]
        put(ws, i, row, {1: SEV_FILL.get(s)})
    put(ws, len(sevs) + 2, ["Total"] + [sum(grid[(s, p)] for s in sevs) for p in pris] + [len(valid)])
    note = len(sevs) + 4
    ws.cell(row=note, column=1, value="Mismatches worth checking: high severity with low priority, "
                                      "or low severity with top priority.").font = Font(italic=True)
    mism = [b for b in valid if (b["severity"] in HIGH_SEVERITY and b["priority"] in ("Low", "Lowest"))
            or (b["severity"] == "Low" and b["priority"] in ("Highest", "Critical"))]
    for j, b in enumerate(mism, note + 1):
        put(ws, j, [b["key"], b["severity"], b["priority"], b.get("summary", "")])

    # ---------- Categories & Components ----------
    ws = wb.create_sheet("By Category")
    cats = Counter(b["category"] for b in valid)
    header(ws, 1, ["Category"] + sevs + ["Total", "% of defects"], [18] + [10] * (len(sevs) + 2))
    for i, (c, n) in enumerate(cats.most_common(), 2):
        put(ws, i, [c] + [sum(1 for b in valid if b["category"] == c and b["severity"] == s) for s in sevs]
            + [n, round(100 * n / len(valid), 1) if valid else 0])
    if cats:
        bar(ws, "Defects by category and severity",
            Reference(ws, min_col=2, max_col=1 + len(sevs), min_row=1, max_row=1 + len(cats)),
            Reference(ws, min_col=1, min_row=2, max_row=1 + len(cats)),
            f"{get_column_letter(len(sevs) + 5)}2", stacked=True, severity_colors=True)

    ws = wb.create_sheet("By Component")
    comp = Counter(c for b in valid for c in b["components"])
    header(ws, 1, ["Component"] + sevs + ["Total", "Cumulative %", "Pareto top 80%"],
           [24] + [10] * (len(sevs) + 3))
    total_c, cum = sum(comp.values()), 0
    for i, (c, n) in enumerate(comp.most_common(), 2):
        prev_cum = cum
        cum += n
        put(ws, i, [c] + [sum(1 for b in valid if c in b["components"] and b["severity"] == s) for s in sevs]
            + [n, round(100 * cum / total_c, 1), "Yes" if prev_cum / total_c < 0.8 else ""],
            {len(sevs) + 4: "FFEB9C" if prev_cum / total_c < 0.8 else None})

    ws = wb.create_sheet("By Environment & Cause")
    header(ws, 1, ["Found in", "Valid defects", "High severity"], [22, 14, 14])
    envs = Counter(b["environment"] for b in valid)
    for i, (e, n) in enumerate(envs.most_common(), 2):
        put(ws, i, [e, n, sum(1 for b in valid if b["environment"] == e and b["severity"] in HIGH_SEVERITY)],
            {1: BAD if e == "Production" else None})
    rc = Counter(b.get("root_cause") or "Not set" for b in valid)
    start = len(envs) + 4
    header(ws, start, ["Root cause", "Valid defects", "% of defects"])
    for i, (c, n) in enumerate(rc.most_common(), start + 1):
        put(ws, i, [c, n, round(100 * n / len(valid), 1) if valid else 0])

    # ---------- Status & Resolution ----------
    ws = wb.create_sheet("Status & Resolution")
    header(ws, 1, ["Status", "Count"], [24, 10])
    st = Counter(b.get("status") or "Unknown" for b in bugs)
    for i, (s, n) in enumerate(st.most_common(), 2):
        put(ws, i, [s, n])
    start = len(st) + 3
    header(ws, start, ["Resolution", "Count", "Counts as valid?"])
    res = Counter(b.get("resolution") or "Unresolved" for b in bugs)
    for i, (s, n) in enumerate(res.most_common(), start + 1):
        put(ws, i, [s, n, "No (rejected)" if s.strip().lower() in REJECTED else "Yes"])

    # ---------- Resolution time ----------
    ws = wb.create_sheet("Resolution Time")
    header(ws, 1, ["Severity", "Resolved", "Avg days", "Median days", "Max days", "Reopened"],
           [16, 10, 10, 12, 10, 10])
    for i, s in enumerate(sevs, 2):
        ds = [b["resolution_days"] for b in valid if b["severity"] == s and b["resolution_days"] is not None]
        put(ws, i, [s, len(ds), round(statistics.mean(ds), 1) if ds else "", statistics.median(ds) if ds else "",
                    max(ds) if ds else "", sum(1 for b in valid if b["severity"] == s and b["reopened"])],
            {1: SEV_FILL.get(s)})

    # ---------- Open defects ----------
    ws = wb.create_sheet("Open Defects")
    header(ws, 1, ["Key", "Summary", "Severity", "Priority", "Status", "Component", "Assignee",
                   "Age (days)", "Escaped"], [12, 50, 11, 10, 14, 18, 18, 10, 9])
    open_b = sorted([b for b in valid if b["open"]],
                    key=lambda b: (SEVERITY_ORDER.index(b["severity"]) if b["severity"] in SEVERITY_ORDER else 99,
                                   d(b.get("created")) or as_of))
    for i, b in enumerate(open_b, 2):
        age = (as_of - d(b["created"])).days if d(b.get("created")) else ""
        put(ws, i, [b["key"], b.get("summary", ""), b["severity"], b["priority"], b.get("status", ""),
                    ", ".join(b["components"]), b.get("assignee", ""), age, "Yes" if b["escaped"] else ""],
            {3: SEV_FILL.get(b["severity"])})

    # ---------- Trend ----------
    ws = wb.create_sheet("Trend")
    series = prev + [(release, bugs)]
    mlist = [(p.get("name", "?"), metrics(pb, p, as_of)) for p, pb in series]
    keys = list(cur.keys())
    header(ws, 1, ["Release"] + keys, [12] + [14] * len(keys))
    for i, (name, m) in enumerate(mlist, 2):
        put(ws, i, [name] + [m[k] if m[k] is not None else "" for k in keys])
    n = len(mlist)
    if n >= 2:
        lc = LineChart()
        lc.title, lc.y_axis.title = "Valid and escaped defects per release", "Defects"
        for col in (keys.index("Valid defects") + 2, keys.index("Escaped to production") + 2,
                    keys.index("High severity (Critical/High)") + 2):
            lc.add_data(Reference(ws, min_col=col, min_row=1, max_row=1 + n), titles_from_data=True)
        lc.set_categories(Reference(ws, min_col=1, min_row=2, max_row=1 + n))
        style_axes(lc)
        for sr in lc.series:
            sr.smooth = False
        lc.width, lc.height = 18, 8
        ws.add_chart(lc, f"A{n + 4}")
        # severity mix per release (stacked)
        all_sevs = levels({b["severity"] for _, pb in series for b in pb if not b["rejected"]})
        top = n + 22
        header(ws, top, ["Release"] + all_sevs)
        for i, (p, pb) in enumerate(series, top + 1):
            c = Counter(b["severity"] for b in pb if not b["rejected"])
            put(ws, i, [p.get("name", "?")] + [c[s] for s in all_sevs])
        bar(ws, "Severity mix per release",
            Reference(ws, min_col=2, max_col=1 + len(all_sevs), min_row=top, max_row=top + n),
            Reference(ws, min_col=1, min_row=top + 1, max_row=top + n), f"H{n + 4}", stacked=True,
            severity_colors=True)
        # category trend
        all_cats = sorted({b["category"] for _, pb in series for b in pb if not b["rejected"]})
        ctop = top + n + 3
        header(ws, ctop, ["Release"] + all_cats)
        for i, (p, pb) in enumerate(series, ctop + 1):
            c = Counter(b["category"] for b in pb if not b["rejected"])
            put(ws, i, [p.get("name", "?")] + [c[x] for x in all_cats])
    else:
        ws.cell(row=4, column=1, value="Add earlier releases to see trends.").font = Font(italic=True)

    # ---------- Defect list ----------
    ws = wb.create_sheet("Defect List")
    cols = ["Key", "Summary", "Severity", "Jira Severity", "Priority", "Category", "Component", "Found in", "Status",
            "Resolution", "Created", "Resolved", "Days to resolve", "Reopened", "Escaped", "Rejected",
            "Assignee", "Root cause", "Linked story"]
    header(ws, 1, cols, [12, 50, 11, 11, 10, 13, 18, 12, 14, 16, 11, 11, 9, 9, 9, 9, 18, 18, 12])
    for i, b in enumerate(sorted(bugs, key=lambda b: b["key"]), 2):
        put(ws, i, [b["key"], b.get("summary", ""), b["severity"], b["jira_severity"], b["priority"], b["category"],
                    ", ".join(b["components"]), b["environment"], b.get("status", ""), b.get("resolution", ""),
                    str(b.get("created", ""))[:10], str(b.get("resolved") or "")[:10],
                    b["resolution_days"] if b["resolution_days"] is not None else "",
                    "Yes" if b["reopened"] else "", "Yes" if b["escaped"] else "",
                    "Yes" if b["rejected"] else "", b.get("assignee", ""), b.get("root_cause", ""),
                    b.get("linked_story", "")], {3: SEV_FILL.get(b["severity"])})
    ws.freeze_panes = "B2"
    ws.auto_filter.ref = f"A1:{get_column_letter(len(cols))}{len(bugs) + 1}"

    if UNMAPPED:
        ws = wb["Summary"]
        ws.cell(row=2, column=1, value="Unmapped Jira severities counted as 'Not set': "
                + ", ".join(sorted(map(str, UNMAPPED)))).font = Font(italic=True, color="C00000")
    wb.save(sys.argv[2])
    if UNMAPPED:
        print("Warning: unmapped severities (add them to severity_map): " + ", ".join(sorted(map(str, UNMAPPED))))
    print(f"Defect report for release {release['name']} written to {sys.argv[2]}: "
          + ", ".join(f"{k}: {v}" for k, v in cur.items() if v is not None)
          + f"; trend over {len(series)} releases")


if __name__ == "__main__":
    main()
