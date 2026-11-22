#!/usr/bin/env python3
"""Detect flaky automated tests from repeated Playwright run reports.

Usage:
  python analyze_flaky_tests.py <report files or folders...> -o <output.xlsx>
         [--json-out <summary.json>] [--min-runs 5] [--env-threshold 0.5]

Inputs: Playwright JSON reporter files (preferred: they include retries) and/or
JUnit XML files. Each file is one run; runs are ordered by their start time.

Per test, each run's outcome is one of:
  P  passed first time        R  passed on retry (flaky within the run)
  F  failed                   S  skipped
  X  expected failure (test.fail) - excluded from flakiness
Runs where a large share of tests failed (>= env-threshold, at least 5 tests)
are treated as environment failures and excluded from per-test verdicts.

Verdicts:
  Flaky              mixed P/F results, or any R, across non-environment runs
  Broken             failed in every one of the last 3 counted runs
  Expected failure   marked test.fail() for a known bug (JSON reports only)
  Insufficient data  fewer than --min-runs counted runs
  Stable             otherwise
"""
import argparse
import glob
import json
import os
import re
import statistics
import sys
import xml.etree.ElementTree as ET
from collections import Counter, defaultdict

from openpyxl import Workbook
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.utils import get_column_letter

ANSI = re.compile(r"\x1b\[[0-9;]*m")
CATEGORIES = [
    ("Timeout / synchronization", re.compile(r"timeout|timed ?out|exceeded|waiting for", re.I)),
    ("Locator", re.compile(r"strict mode violation|resolved to \d+ elements|not found|no element|"
                           r"element is not (visible|attached|enabled|stable)|detached", re.I)),
    ("Isolation / teardown", re.compile(r"has been closed|target closed|context closed|"
                                        r"execution context was destroyed", re.I)),
    ("Environment / network", re.compile(r"net::err|econn|enotfound|socket hang up|50[0234]|"
                                         r"service unavailable|bad gateway", re.I)),
    ("Assertion / data state", re.compile(r"expect\(|expected|received|tohave|tobe|toequal", re.I)),
]
FILLS = {"P": "C6EFCE", "R": "FFEB9C", "F": "FFC7CE", "S": "EDEDED", "X": "DDEBF7", "E": "D9D9D9",
         "Flaky": "FFEB9C", "Broken": "FFC7CE", "Stable": "C6EFCE", "Insufficient data": "EDEDED",
         "Expected failure": "DDEBF7",
         "High": "FFC7CE", "Medium": "FFEB9C", "Low": "DDEBF7", "Yes": "D9D9D9"}
HEADER_FILL = PatternFill("solid", fgColor="1F3864")
HEADER_FONT = Font(bold=True, color="FFFFFF")
THIN = Side(style="thin", color="BFBFBF")
BORDER = Border(left=THIN, right=THIN, top=THIN, bottom=THIN)
WRAP = Alignment(wrap_text=True, vertical="top")


def signature(message):
    """First meaningful line of an error, with volatile values normalized."""
    if not message:
        return ""
    lines = [l.strip() for l in ANSI.sub("", message).splitlines() if l.strip()]
    line = lines[0] if lines else ""
    line = re.sub(r"\d+", "N", line)
    line = re.sub(r"(['\"]).{40,}?\1", r"\1…\1", line)
    return line[:140]


def category(message):
    text = ANSI.sub("", message or "")
    for name, pattern in CATEGORIES:
        if pattern.search(text):
            return name
    return "Other"


# ---------- parsers ----------

def iter_tests(data):
    stack = list(data.get("suites") or [])
    while stack:
        s = stack.pop()
        stack += s.get("suites") or []
        for spec in s.get("specs") or []:
            yield from spec.get("tests") or []


def parse_playwright_json(path, data):
    run = {"id": os.path.basename(path), "start": (data.get("stats") or {}).get("startTime", ""),
           "tests": {}}

    projects = {t.get("projectName") or "" for t in iter_tests(data)}
    multi = len(projects) > 1

    def walk(suite, titles, file):
        file = suite.get("file") or file
        here = titles + ([suite["title"]] if suite.get("title") and suite.get("title") != file else [])
        for spec in suite.get("specs") or []:
            for t in spec.get("tests") or []:
                name = " › ".join(here + [spec.get("title", "")])
                tid = f"{os.path.basename(file)} › {name}"
                if multi:
                    tid += f" [{t.get('projectName')}]"
                results = t.get("results") or []
                durations = [r.get("duration") or 0 for r in results]
                errors = [((r.get("error") or {}).get("message")
                           or " ".join((e.get("message") or "") for e in r.get("errors") or []))
                          for r in results if r.get("status") not in ("passed", "skipped")]
                status = t.get("status")
                if status == "skipped":
                    outcome = "S"
                elif t.get("expectedStatus") == "failed" and status == "expected":
                    outcome = "X"
                elif status == "flaky":
                    outcome = "R"
                elif status == "expected":
                    outcome = "P"
                else:
                    outcome = "F"
                run["tests"][tid] = {"title": spec.get("title", ""), "file": file,
                                     "tags": spec.get("tags") or [], "outcome": outcome,
                                     "retries": max(0, len(results) - 1),
                                     "duration": durations[-1] if durations else 0,
                                     "errors": [e for e in errors if e]}
        for child in suite.get("suites") or []:
            walk(child, here, file)

    for s in data.get("suites") or []:
        walk(s, [], s.get("file") or s.get("title", ""))
    return run


def parse_junit(path):
    root = ET.parse(path).getroot()
    suites = [root] if root.tag == "testsuite" else root.findall("testsuite")
    start = root.get("timestamp") or next((s.get("timestamp") for s in suites if s.get("timestamp")), "")
    run = {"id": os.path.basename(path), "start": start or "", "tests": {}}
    for s in suites:
        for tc in s.iter("testcase"):
            file = tc.get("classname") or s.get("name", "")
            title = tc.get("name", "")
            failure = tc.find("failure")
            if failure is None:
                failure = tc.find("error")
            if tc.find("skipped") is not None:
                outcome, errors = "S", []
            elif failure is not None:
                outcome = "F"
                errors = [(failure.get("message") or "") + "\n" + (failure.text or "")]
            else:
                outcome, errors = "P", []
            run["tests"][f"{os.path.basename(file)} › {title}"] = {
                "title": title, "file": file, "tags": re.findall(r"@[\w-]+", title),
                "outcome": outcome, "retries": 0,
                "duration": float(tc.get("time") or 0) * 1000, "errors": errors}
    return run


def load_runs(paths):
    files = []
    for p in paths:
        if os.path.isdir(p):
            files += sorted(glob.glob(os.path.join(p, "**", "*.json"), recursive=True))
            files += sorted(glob.glob(os.path.join(p, "**", "*.xml"), recursive=True))
        else:
            files.append(p)
    runs = []
    for f in files:
        try:
            if f.lower().endswith(".json"):
                with open(f, encoding="utf-8") as fh:
                    data = json.load(fh)
                if "suites" not in data:
                    continue
                runs.append(parse_playwright_json(f, data))
            elif f.lower().endswith(".xml"):
                runs.append(parse_junit(f))
        except (json.JSONDecodeError, ET.ParseError) as e:
            print(f"Skipped unreadable file {f}: {e}", file=sys.stderr)
    runs = [r for r in runs if r["tests"]]
    runs.sort(key=lambda r: (r["start"] or "", r["id"]))
    return runs


# ---------- analysis ----------

def analyze(runs, min_runs, env_threshold):
    for r in runs:
        outs = [t["outcome"] for t in r["tests"].values() if t["outcome"] in ("P", "R", "F")]
        failed = outs.count("F")
        r["failed"], r["executed"] = failed, len(outs)
        r["environmental"] = failed >= 5 and outs and failed / len(outs) >= env_threshold

    tests = defaultdict(lambda: {"history": [], "durations": [], "errors": []})
    for i, r in enumerate(runs):
        for tid, t in r["tests"].items():
            rec = tests[tid]
            rec.update(title=t["title"], file=t["file"], tags=t["tags"])
            rec["history"].append((i, "E" if r["environmental"] and t["outcome"] == "F" else t["outcome"]))
            if not r["environmental"]:
                if t["outcome"] in ("P", "R", "F"):
                    rec["durations"].append(t["duration"])
                rec["errors"] += [(r["id"], e) for e in t["errors"]]

    report = []
    for tid, rec in tests.items():
        counted = [o for _, o in rec["history"] if o in ("P", "R", "F")]
        c = Counter(counted)
        runs_n = len(counted)
        fail_like = c["F"] + c["R"]
        flips = sum(1 for a, b in zip(counted, counted[1:]) if (a == "F") != (b == "F"))
        sigs = Counter(signature(e) for _, e in rec["errors"])
        cats = Counter(category(e) for _, e in rec["errors"])
        durs = rec["durations"]
        cv = (statistics.pstdev(durs) / statistics.mean(durs)) if len(durs) > 1 and statistics.mean(durs) else 0

        if runs_n >= 3 and all(o == "F" for o in counted[-3:]):
            verdict = "Broken"
        elif c["R"] or (c["P"] and c["F"]):
            verdict = "Flaky"  # mixed results are evidence even with few runs
        elif any(o == "X" for _, o in rec["history"]):
            verdict = "Expected failure"  # test.fail() for a known bug
        elif runs_n < min_runs:
            verdict = "Insufficient data"
        else:
            verdict = "Stable"

        rate = fail_like / runs_n if runs_n else 0
        recent = [o for o in counted[-5:]]
        if verdict == "Flaky":
            severity = ("High" if rate >= 0.2 or sum(o in "FR" for o in recent) >= 2
                        else "Medium" if rate >= 0.05 else "Low")
        else:
            severity = ""
        report.append({
            "id": tid, "title": rec["title"], "file": rec["file"], "tags": rec["tags"],
            "verdict": verdict, "severity": severity, "runs": runs_n,
            "passed": c["P"], "passed_on_retry": c["R"], "failed": c["F"],
            "skipped": sum(1 for _, o in rec["history"] if o == "S"),
            "env_failures": sum(1 for _, o in rec["history"] if o == "E"),
            "failure_rate": round(100 * rate, 1), "flips": flips,
            "duration_avg_s": round(statistics.mean(durs) / 1000, 2) if durs else 0,
            "duration_max_s": round(max(durs) / 1000, 2) if durs else 0,
            "duration_cv": round(cv, 2),
            "top_signature": sigs.most_common(1)[0][0] if sigs else "",
            "signatures": len(sigs),
            "likely_cause": cats.most_common(1)[0][0] if cats else "",
            "history": "".join(o for _, o in rec["history"]),
            "history_by_run": rec["history"],
            "last_seen_run": runs[rec["history"][-1][0]]["id"],
        })
    order = {"Flaky": 0, "Broken": 1, "Expected failure": 2, "Insufficient data": 3, "Stable": 4}
    sev = {"High": 0, "Medium": 1, "Low": 2, "": 3}
    report.sort(key=lambda t: (order[t["verdict"]], sev[t["severity"]], -t["failure_rate"], t["id"]))
    return report


# ---------- output ----------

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


def write_workbook(path, runs, report, min_runs, env_threshold):
    wb = Workbook()
    ws = wb.active
    ws.title = "Summary"
    ws["A1"] = "Flaky Test Analysis"
    ws["A1"].font = Font(bold=True, size=14)
    v = Counter(t["verdict"] for t in report)
    s = Counter(t["severity"] for t in report if t["severity"])
    env_runs = [r for r in runs if r["environmental"]]
    total_exec = sum(t["runs"] for t in report)
    total_fail = sum(t["failed"] + t["passed_on_retry"] for t in report)
    info = [
        ("Runs analyzed", len(runs)),
        ("Period", f"{runs[0]['start'] or runs[0]['id']}  →  {runs[-1]['start'] or runs[-1]['id']}"),
        ("Environment-failure runs (excluded)", len(env_runs)),
        ("Tests analyzed", len(report)),
        ("", ""),
        ("Flaky", v["Flaky"]), ("  High", s["High"]), ("  Medium", s["Medium"]), ("  Low", s["Low"]),
        ("Broken (failing every recent run)", v["Broken"]),
        ("Expected failure (known bugs)", v["Expected failure"]),
        ("Insufficient data", v["Insufficient data"]),
        ("Stable", v["Stable"]),
        ("", ""),
        ("Suite pass-first-time rate",
         f"{round(100 * (1 - total_fail / total_exec), 1)}%" if total_exec else "N/A"),
        ("Timing risk (duration CV > 0.5)", sum(1 for t in report if t["duration_cv"] > 0.5)),
        ("", ""),
        ("Thresholds", f"min runs {min_runs}; environment run if ≥{int(env_threshold * 100)}% "
                       f"of tests (and ≥5) failed; Broken = failed last 3 runs"),
        ("Legend", "P passed · R passed on retry · F failed · E failed in environment run · "
                   "S skipped · X expected failure"),
    ]
    for i, (k, val) in enumerate(info, 3):
        ws.cell(row=i, column=1, value=k).font = Font(bold=True)
        cell = ws.cell(row=i, column=2, value=val)
        key = k.strip()
        if key in FILLS and val:
            cell.fill = PatternFill("solid", fgColor=FILLS[key])
    ws.column_dimensions["A"].width = 36
    ws.column_dimensions["B"].width = 80

    headers = ["Test", "File", "Verdict", "Severity", "Runs", "Passed", "Passed on Retry",
               "Failed", "Failure Rate %", "Flips", "Likely Cause", "Top Error Signature",
               "Distinct Errors", "Avg s", "Max s", "Duration CV", "History (oldest→newest)"]
    widths = [45, 30, 12, 10, 7, 8, 9, 8, 9, 7, 22, 55, 9, 7, 7, 9, 30]

    def rows(ts):
        return [[t["title"], t["file"], t["verdict"], t["severity"], t["runs"], t["passed"],
                 t["passed_on_retry"], t["failed"], t["failure_rate"], t["flips"], t["likely_cause"],
                 t["top_signature"], t["signatures"], t["duration_avg_s"], t["duration_max_s"],
                 t["duration_cv"], t["history"]] for t in ts]

    table(wb.create_sheet("Flaky Tests"), headers,
          rows([t for t in report if t["verdict"] == "Flaky"]), widths, fill_cols=(2, 3))
    table(wb.create_sheet("Broken Tests"), headers,
          rows([t for t in report if t["verdict"] == "Broken"]), widths, fill_cols=(2, 3))
    table(wb.create_sheet("All Tests"), headers, rows(report), widths, fill_cols=(2, 3))

    # Run matrix: non-stable tests x runs
    ws = wb.create_sheet("Run Matrix")
    focus = [t for t in report if t["verdict"] != "Stable"] or report
    hdr = ["Test", "Verdict"] + [f"R{i + 1}" for i in range(len(runs))]
    for c, h in enumerate(hdr, 1):
        cell = ws.cell(row=1, column=c, value=h)
        cell.fill, cell.font = HEADER_FILL, HEADER_FONT
    for r, t in enumerate(focus, 2):
        ws.cell(row=r, column=1, value=t["title"])
        ws.cell(row=r, column=2, value=t["verdict"]).fill = PatternFill("solid", fgColor=FILLS[t["verdict"]])
        # place each outcome in its own run's column; blank = test not in that run
        for i, o in t["history_by_run"]:
            cell = ws.cell(row=r, column=3 + i, value=o)
            cell.alignment = Alignment(horizontal="center")
            if o in FILLS:
                cell.fill = PatternFill("solid", fgColor=FILLS[o])
    ws.column_dimensions["A"].width = 50
    ws.column_dimensions["B"].width = 14
    for c in range(3, len(hdr) + 1):
        ws.column_dimensions[get_column_letter(c)].width = 5
    ws.freeze_panes = "C2"

    # Failure signatures across flaky/broken tests
    sig = defaultdict(lambda: {"tests": set(), "count": 0, "cause": ""})
    for t in report:
        if t["verdict"] in ("Flaky", "Broken") and t["top_signature"]:
            e = sig[t["top_signature"]]
            e["tests"].add(t["title"])
            e["count"] += t["failed"] + t["passed_on_retry"]
            e["cause"] = t["likely_cause"]
    sig_rows = sorted(([k, v["cause"], len(v["tests"]), v["count"], "; ".join(sorted(v["tests"]))]
                       for k, v in sig.items()), key=lambda r: (-r[2], -r[3]))
    table(wb.create_sheet("Failure Signatures"),
          ["Error Signature", "Likely Cause", "Tests Affected", "Failures", "Tests"],
          sig_rows, [60, 22, 9, 9, 70])

    run_rows = [[f"R{i + 1}", r["id"], r["start"], r["executed"], r["failed"],
                 "Yes" if r["environmental"] else ""] for i, r in enumerate(runs)]
    table(wb.create_sheet("Runs"), ["Run", "Report File", "Start", "Executed", "Failed",
                                    "Environment Failure"], run_rows, [6, 40, 26, 9, 8, 12],
          fill_cols=(5,))
    wb.save(path)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("inputs", nargs="+")
    ap.add_argument("-o", "--output", required=True)
    ap.add_argument("--json-out")
    ap.add_argument("--min-runs", type=int, default=5)
    ap.add_argument("--env-threshold", type=float, default=0.5)
    a = ap.parse_args()

    runs = load_runs(a.inputs)
    if len(runs) < 2:
        sys.exit("Error: need at least 2 run reports (Playwright JSON or JUnit XML)")
    report = analyze(runs, a.min_runs, a.env_threshold)
    write_workbook(a.output, runs, report, a.min_runs, a.env_threshold)
    if a.json_out:
        with open(a.json_out, "w", encoding="utf-8") as f:
            json.dump({"runs": [{k: r[k] for k in ("id", "start", "executed", "failed", "environmental")}
                                for r in runs],
                       "tests": [{k: v for k, v in t.items() if k != "history_by_run"}
                                 for t in report if t["verdict"] != "Stable"]},
                      f, ensure_ascii=False, indent=2)
    v = Counter(t["verdict"] for t in report)
    print(f"Analyzed {len(runs)} runs ({sum(r['environmental'] for r in runs)} environment failures), "
          f"{len(report)} tests: flaky {v['Flaky']}, broken {v['Broken']}, "
          f"insufficient data {v['Insufficient data']}, stable {v['Stable']}. Written to {a.output}")


if __name__ == "__main__":
    main()
