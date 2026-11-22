#!/usr/bin/env python3
"""Build a Risks & Progress report (Excel, with charts) for a release or sprint.

Usage: python build_risk_progress_report.py <status.json> <output.xlsx>

Computes testing progress against milestones (with a completion forecast from
the execution rate), RAG statuses, a scored risk/problem register, blockers,
and bug hotspots that support the problem definitions. See
references/risks-progress.md for the input format.
"""
import json
import sys
from collections import Counter, defaultdict
from datetime import date, datetime, timedelta

from openpyxl import Workbook
from openpyxl.chart import BarChart, LineChart, Reference
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.utils import get_column_letter

RAG = {"Red": "FF7C80", "Amber": "FFD966", "Green": "A9D08E", "Done": "C6EFCE", "Grey": "D9D9D9"}
HIGH_SEVERITY = {"Blocker", "Critical", "Major", "High"}
SEV_ORDER = ["Blocker", "Critical", "Major", "High", "Medium", "Minor", "Low", "Trivial", "Not set"]
REJECTED = {"won't do", "won't fix", "not a bug", "duplicate", "cannot reproduce", "invalid", "rejected"}
DAYS = {"mon": 0, "tue": 1, "wed": 2, "thu": 3, "fri": 4, "sat": 5, "sun": 6}
TEST_STATES = ["Not started", "Ready for testing", "In testing", "Blocked", "Tested", "Done"]
HEADER_FILL = PatternFill("solid", fgColor="1F3864")
HEADER_FONT = Font(bold=True, color="FFFFFF")
THIN = Side(style="thin", color="BFBFBF")
BORDER = Border(left=THIN, right=THIN, top=THIN, bottom=THIN)
WRAP = Alignment(wrap_text=True, vertical="top")


def d(s):
    return datetime.fromisoformat(str(s)[:10]).date() if s else None


def working_days(a, b, weekend):
    """Working days in (a, b]; negative if b < a."""
    if not a or not b:
        return 0
    sign, (a, b) = (1, (a, b)) if b >= a else (-1, (b, a))
    n, cur = 0, a
    while cur < b:
        cur += timedelta(days=1)
        if cur.weekday() not in weekend:
            n += 1
    return sign * n


def add_working_days(start, n, weekend):
    cur, left = start, n
    while left > 0:
        cur += timedelta(days=1)
        if cur.weekday() not in weekend:
            left -= 1
    return cur


def header(ws, row, headers, widths=None):
    for c, h in enumerate(headers, 1):
        cell = ws.cell(row=row, column=c, value=h)
        cell.fill, cell.font, cell.border = HEADER_FILL, HEADER_FONT, BORDER
        cell.alignment = Alignment(wrap_text=True, vertical="center")
    for c, w in enumerate(widths or [], 1):
        ws.column_dimensions[get_column_letter(c)].width = w


def put(ws, row, values, fills=None):
    for c, v in enumerate(values, 1):
        cell = ws.cell(row=row, column=c, value=v)
        cell.border, cell.alignment = BORDER, WRAP
        if fills and fills.get(c):
            cell.fill = PatternFill("solid", fgColor=fills[c])


def axes(ch):
    ch.y_axis.scaling.min = 0
    ch.x_axis.delete = False
    ch.y_axis.delete = False


def risk_rag(score):
    return "Red" if score >= 15 else "Amber" if score >= 8 else "Green"


def main():
    if len(sys.argv) != 3:
        sys.exit("Usage: build_risk_progress_report.py <status.json> <output.xlsx>")
    with open(sys.argv[1], encoding="utf-8") as f:
        data = json.load(f)
    today = d(data.get("as_of")) or date.today()
    weekend = {DAYS[w.lower()[:3]] for w in data.get("weekend", ["Sat", "Sun"])}
    errors = []

    # ---------- execution & forecast ----------
    ex = data.get("execution") or {}
    planned = int(ex.get("planned") or 0)
    passed, failed = int(ex.get("passed") or 0), int(ex.get("failed") or 0)
    blocked = int(ex.get("blocked") or 0)
    executed = passed + failed
    remaining = max(planned - executed, 0)
    start = d(ex.get("start"))
    log = sorted(ex.get("daily") or [], key=lambda x: x["date"])
    recent = [x for x in log if d(x["date"]) <= today][-5:]
    if len(recent) >= 2:
        span = working_days(d(recent[0]["date"]), d(recent[-1]["date"]), weekend) or 1
        rate = (recent[-1]["executed"] - recent[0]["executed"]) / span
        rate_basis = f"last {len(recent)} logged days"
    else:
        elapsed = working_days(start, today, weekend) if start else 0
        rate = executed / elapsed if elapsed > 0 else 0
        rate_basis = "average since execution start"
    forecast = add_working_days(today, int(-(-remaining // rate)), weekend) if rate > 0 and remaining else (
        today if not remaining else None)

    # ---------- milestones ----------
    ms_rows, ms_rag = [], []
    exec_ms = data.get("execution_milestone")
    for m in data.get("milestones") or []:
        p, a = d(m.get("planned")), d(m.get("actual"))
        if a:
            rag, note = ("Done" if a <= p else "Amber"), ("On time" if a <= p else f"Done {(a - p).days} day{'s' if (a - p).days != 1 else ''} late")
        elif p and today > p:
            rag, note = "Red", f"Overdue by {working_days(p, today, weekend)} working days"
        elif m.get("name") == exec_ms and forecast and p and forecast > p:
            slip = working_days(p, forecast, weekend)
            rag, note = ("Red" if slip > 2 else "Amber"), f"Forecast {forecast} — {slip} working days late"
        elif p and working_days(today, p, weekend) <= 2:
            rag, note = "Amber", "Due within 2 working days"
        else:
            rag, note = "Green", "On track"
        if m.get("note"):
            note += f" — {m['note']}"
        ms_rag.append(rag)
        ms_rows.append([m.get("name", ""), str(p or ""), str(a or ""), rag, note, m.get("owner", "")])

    # ---------- stories ----------
    stories = data.get("stories") or []
    st_count = Counter(s.get("test_status") or "Not started" for s in stories)
    for s in stories:
        if s.get("test_status") and s["test_status"] not in TEST_STATES:
            errors.append(f"{s.get('key')}: test_status must be one of {TEST_STATES}")

    # ---------- bugs ----------
    bugs = [b for b in data.get("bugs") or [] if (b.get("resolution") or "").lower() not in REJECTED]
    open_bugs = [b for b in bugs if (b.get("status_category") or "").lower() != "done"]
    open_high = [b for b in open_bugs if (b.get("severity") or b.get("priority")) in HIGH_SEVERITY
                 or b.get("priority") in ("Highest",)]
    open_blocker = [b for b in open_bugs if b.get("severity") == "Blocker" or b.get("priority") == "Highest"]

    # ---------- risks / problems ----------
    risks = []
    for r in data.get("risks") or []:
        try:
            li, im = int(r["likelihood"]), int(r["impact"])
        except (KeyError, ValueError, TypeError):
            errors.append(f"{r.get('id', '?')}: likelihood and impact must be 1-5")
            continue
        if not (1 <= li <= 5 and 1 <= im <= 5):
            errors.append(f"{r.get('id', '?')}: likelihood and impact must be 1-5")
            continue
        risks.append({**r, "score": li * im, "rag": risk_rag(li * im)})
    if errors:
        sys.exit("Error: " + "; ".join(errors))
    risks.sort(key=lambda r: (-r["score"], r.get("id", "")))
    blockers = data.get("blockers") or []

    # ---------- overall RAG ----------
    reasons = []
    if "Red" in ms_rag:
        reasons.append("milestone overdue or forecast to slip")
    if any(r["rag"] == "Red" for r in risks):
        reasons.append("high-score risk open")
    if open_blocker:
        reasons.append(f"{len(open_blocker)} open blocker/highest-priority bug(s)")
    if any(b.get("impact") == "High" for b in blockers):
        reasons.append("high-impact blocker")
    overall = "Red" if reasons else None
    if not overall:
        amber = []
        if "Amber" in ms_rag:
            amber.append("milestone at risk")
        if any(r["rag"] == "Amber" for r in risks):
            amber.append("medium risks open")
        if open_high:
            amber.append(f"{len(open_high)} open high-severity bug(s)")
        if blockers:
            amber.append(f"{len(blockers)} blocker(s)")
        overall, reasons = ("Amber", amber) if amber else ("Green", ["on track"])

    wb = Workbook()

    # ---------- Dashboard ----------
    ws = wb.active
    ws.title = "Dashboard"
    ws["A1"] = f"Risks & Progress — {data.get('scope', '')}"
    ws["A1"].font = Font(bold=True, size=14)
    ws["A3"], ws["B3"] = "Overall status", overall
    ws["A3"].font = Font(bold=True)
    ws["B3"].fill = PatternFill("solid", fgColor=RAG[overall])
    ws["B3"].font = Font(bold=True)
    ws["C3"] = "; ".join(reasons)
    info = [("Team", data.get("team", "")), ("Report date", today.isoformat()),
            ("Target release date", data.get("release_date", ""))]
    for i, (k, v) in enumerate(info, 4):
        ws.cell(row=i, column=1, value=k).font = Font(bold=True)
        ws.cell(row=i, column=2, value=v)
    r = 8
    header(ws, r, ["Progress", "Value"])
    pct = lambda a, b: f"{round(100 * a / b, 1)}%" if b else "N/A"
    kpis = [
        ("Stories in scope", len(stories)),
        ("Stories tested / done", st_count["Tested"] + st_count["Done"]),
        ("Stories blocked", st_count["Blocked"]),
        ("Test cases planned", planned),
        ("Executed", f"{executed} ({pct(executed, planned)})"),
        ("Passed", f"{passed} (pass rate {pct(passed, executed)})"),
        ("Failed", failed), ("Blocked test cases", blocked), ("Not run", remaining),
        ("Execution rate", f"{round(rate, 1)} TCs per working day ({rate_basis})"),
        ("Forecast execution complete", str(forecast) if forecast else "Can't forecast (no progress yet)"),
        ("Open bugs", len(open_bugs)), ("  Open high severity", len(open_high)),
        ("Open risks (Red / Amber / Green)",
         f"{sum(x['rag'] == 'Red' for x in risks)} / {sum(x['rag'] == 'Amber' for x in risks)} / "
         f"{sum(x['rag'] == 'Green' for x in risks)}"),
        ("Active blockers", len(blockers)),
    ]
    for k, v in kpis:
        r += 1
        put(ws, r, [k, str(v)])
    r += 2
    header(ws, r, ["Milestone", "Planned", "Actual", "Status", "Note", "Owner"])
    for row in ms_rows:
        r += 1
        put(ws, r, row, {4: RAG.get(row[3])})
    for col, w in zip("ABCDEF", (34, 40, 12, 10, 44, 16)):
        ws.column_dimensions[col].width = w

    # ---------- Progress ----------
    ws = wb.create_sheet("Progress")
    header(ws, 1, ["Story test status", "Stories"], [22, 10])
    states = [s for s in TEST_STATES if st_count[s]]
    for i, s in enumerate(states, 2):
        put(ws, i, [s, st_count[s]], {1: RAG["Red"] if s == "Blocked" else None})
    if states:
        ch = BarChart()
        ch.type, ch.title, ch.legend = "bar", "Stories by test status", None
        ch.add_data(Reference(ws, min_col=2, min_row=1, max_row=1 + len(states)), titles_from_data=True)
        ch.set_categories(Reference(ws, min_col=1, min_row=2, max_row=1 + len(states)))
        axes(ch)
        ch.y_axis.majorUnit = 1 if max(st_count.values()) <= 10 else None
        ch.width, ch.height = 14, 7
        ws.add_chart(ch, "D1")
    top = max(len(states) + 3, 17)
    header(ws, top, ["Date", "Executed (cumulative)", "Passed", "Failed", "Planned total"], [22, 14, 10, 10, 12])
    for i, x in enumerate(log, top + 1):
        put(ws, i, [x["date"], x["executed"], x.get("passed", ""), x.get("failed", ""), planned])
    if len(log) >= 2:
        lc = LineChart()
        lc.title, lc.y_axis.title = "Execution burn-up", "Test cases"
        lc.add_data(Reference(ws, min_col=2, min_row=top, max_row=top + len(log)), titles_from_data=True)
        lc.add_data(Reference(ws, min_col=5, min_row=top, max_row=top + len(log)), titles_from_data=True)
        lc.set_categories(Reference(ws, min_col=1, min_row=top + 1, max_row=top + len(log)))
        axes(lc)
        for sr in lc.series:
            sr.smooth = False
        lc.width, lc.height = 16, 8
        ws.add_chart(lc, f"G{top}")
    sr0 = top + len(log) + 3
    header(ws, sr0, ["Story", "Summary", "Jira status", "Test status", "Open bugs", "Note"])
    bug_by_story = Counter(b.get("linked_story") for b in open_bugs)
    for i, s in enumerate(sorted(stories, key=lambda s: TEST_STATES.index(s.get("test_status") or "Not started")),
                          sr0 + 1):
        put(ws, i, [s.get("key"), s.get("summary", ""), s.get("status", ""), s.get("test_status") or "Not started",
                    bug_by_story.get(s.get("key"), 0) or "", s.get("note", "")],
            {4: RAG["Red"] if s.get("test_status") == "Blocked" else None})
    ws.column_dimensions["B"].width = 44

    # ---------- Risks & Problems ----------
    ws = wb.create_sheet("Risks & Problems")
    header(ws, 1, ["ID", "Type", "Title", "Problem statement", "Evidence", "Related issues", "Likelihood",
                   "Impact", "Score", "Status", "Owner", "Mitigation / action", "Due"],
           [8, 11, 30, 50, 45, 20, 10, 8, 7, 9, 16, 45, 11])
    for i, x in enumerate(risks, 2):
        put(ws, i, [x.get("id"), x.get("type", "Risk"), x.get("title", ""), x.get("statement", ""),
                    x.get("evidence", ""), ", ".join(x.get("issues") or []), x["likelihood"], x["impact"],
                    x["score"], x["rag"], x.get("owner", ""), x.get("action", ""), x.get("due", "")],
                {10: RAG[x["rag"]]})
    ws.freeze_panes = "D2"
    # heat map
    hm = len(risks) + 4
    ws.cell(row=hm, column=1, value="Risk heat map (count by likelihood × impact)").font = Font(bold=True)
    grid = Counter((x["likelihood"], x["impact"]) for x in risks)
    ws.cell(row=hm + 1, column=1, value="Likelihood \\ Impact").font = Font(bold=True)
    for im in range(1, 6):
        ws.cell(row=hm + 1, column=1 + im, value=im).font = Font(bold=True)
    for li in range(5, 0, -1):
        rr = hm + 2 + (5 - li)
        ws.cell(row=rr, column=1, value=li).font = Font(bold=True)
        for im in range(1, 6):
            cell = ws.cell(row=rr, column=1 + im, value=grid[(li, im)] or "")
            cell.fill = PatternFill("solid", fgColor=RAG[risk_rag(li * im)])
            cell.alignment = Alignment(horizontal="center")
            cell.border = BORDER

    # ---------- Blockers ----------
    ws = wb.create_sheet("Blockers")
    header(ws, 1, ["Item", "Type", "Description", "Blocking", "Since", "Working days", "Impact", "Owner",
                   "Next step"], [12, 14, 46, 24, 11, 9, 9, 16, 40])
    for i, b in enumerate(sorted(blockers, key=lambda b: d(b.get("since")) or today), 2):
        age = working_days(d(b.get("since")), today, weekend) if b.get("since") else ""
        put(ws, i, [b.get("key", ""), b.get("type", ""), b.get("description", ""),
                    ", ".join(b.get("blocking") or []), b.get("since", ""), age, b.get("impact", ""),
                    b.get("owner", ""), b.get("next_step", "")],
            {7: RAG["Red"] if b.get("impact") == "High" else RAG["Amber"] if b.get("impact") == "Medium" else None})

    # ---------- Hotspots ----------
    ws = wb.create_sheet("Bug Hotspots")
    header(ws, 1, ["Component", "Category", "Bugs", "Open", "Open high sev.", "Reopened",
                   "Stories affected", "Keys"], [20, 14, 7, 7, 10, 9, 22, 50])
    groups = defaultdict(list)
    for b in bugs:
        for c in b.get("components") or ["No component"]:
            groups[(c, b.get("category") or "Uncategorized")].append(b)
    rows = []
    for (c, cat), bs in groups.items():
        rows.append([c, cat, len(bs), sum(b in open_bugs for b in bs), sum(b in open_high for b in bs),
                     sum(int(b.get("reopen_count") or 0) > 0 for b in bs),
                     ", ".join(sorted({b.get("linked_story") for b in bs if b.get("linked_story")})),
                     ", ".join(b["key"] for b in bs)])
    rows.sort(key=lambda x: (-x[4], -x[3], -x[2]))
    for i, row in enumerate(rows, 2):
        put(ws, i, row, {5: RAG["Red"] if row[4] else None})
    rc = Counter(b.get("root_cause") or "Not set" for b in bugs)
    top = len(rows) + 4
    header(ws, top, ["Root cause", "Bugs"])
    for i, (k, v) in enumerate(rc.most_common(), top + 1):
        put(ws, i, [k, v])

    # ---------- Open bugs ----------
    ws = wb.create_sheet("Open Bugs")
    header(ws, 1, ["Key", "Summary", "Severity", "Priority", "Status", "Component", "Story", "Age (working days)",
                   "Reopened"], [12, 50, 10, 10, 14, 18, 12, 10, 9])
    ob = sorted(open_bugs, key=lambda b: (SEV_ORDER.index(b.get("severity")) if b.get("severity") in SEV_ORDER
                                          else 99, b.get("created") or ""))
    for i, b in enumerate(ob, 2):
        put(ws, i, [b["key"], b.get("summary", ""), b.get("severity", "Not set"), b.get("priority", ""),
                    b.get("status", ""), ", ".join(b.get("components") or []), b.get("linked_story", ""),
                    working_days(d(b.get("created")), today, weekend) if b.get("created") else "",
                    "Yes" if int(b.get("reopen_count") or 0) else ""],
                {3: RAG["Red"] if b.get("severity") in HIGH_SEVERITY else None})

    wb.save(sys.argv[2])
    print(f"Risks & Progress written to {sys.argv[2]}: overall {overall} ({'; '.join(reasons)}); "
          f"executed {executed}/{planned}, pass rate {pct(passed, executed)}, forecast {forecast}; "
          f"{len(risks)} risks, {len(blockers)} blockers, {len(open_bugs)} open bugs")


if __name__ == "__main__":
    main()
