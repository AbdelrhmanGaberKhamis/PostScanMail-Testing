#!/usr/bin/env python3
"""Suggest locator updates for Playwright tests that failed because the UI changed.

Usage:
  python heal_locators.py <report.json ...> -o <healing.xlsx> [--json-out <healing.json>]
         [--repo <automation repo>]

Reads Playwright JSON reports. For each failed test whose error is a locator
problem, it takes the page snapshot Playwright saved at the moment of failure
(error-context.md), finds the elements that best match the old locator, and
proposes a new role-based locator with a confidence level. With --repo, it also
finds where the old locator is defined (often a page object, not the failing line).

It never edits code. Suggestions are for review: a missing element or a changed
label can be a product defect rather than an intended UI change.
"""
import argparse
import difflib
import glob
import json
import os
import re
import sys
from collections import Counter

from openpyxl import Workbook
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.utils import get_column_letter

ANSI = re.compile(r"\x1b\[[0-9;]*m")
FORM_ROLES = {"textbox", "searchbox", "combobox", "checkbox", "radio", "spinbutton", "slider", "switch",
              "listbox"}
RELATED = [{"button", "link", "menuitem", "tab"}, {"textbox", "searchbox", "combobox", "spinbutton"},
           {"checkbox", "switch", "radio"}, {"heading"}, {"row", "cell", "gridcell"}]
ROLE_HINTS = {"btn": "button", "button": "button", "link": "link", "input": "textbox", "field": "textbox",
              "txt": "textbox", "select": "combobox", "dropdown": "combobox", "chk": "checkbox",
              "checkbox": "checkbox", "tab": "tab", "title": "heading", "header": "heading"}
STOP = {"the", "a", "an", "of", "to", "and", "v2", "v3", "new", "old", "id", "el", "wrapper", "container"}
FILLS = {"High": "C6EFCE", "Medium": "FFEB9C", "Low": "FFC7CE", "Element missing": "FFC7CE",
         "Choose element": "DDEBF7"}
HEADER_FILL = PatternFill("solid", fgColor="1F3864")
HEADER_FONT = Font(bold=True, color="FFFFFF")
THIN = Side(style="thin", color="BFBFBF")
BORDER = Border(left=THIN, right=THIN, top=THIN, bottom=THIN)
WRAP = Alignment(wrap_text=True, vertical="top")


# ---------- locator parsing ----------

def split_args(arg):
    """First string literal and simple options from a locator call's argument text."""
    m = re.match(r"""\s*(['"`])((?:\\.|(?!\1).)*)\1""", arg)
    first = m.group(2) if m else arg.strip()
    name = re.search(r"""name:\s*(['"`])((?:\\.|(?!\1).)*)\1""", arg)
    regex_name = re.search(r"name:\s*/(.+?)/[a-z]*", arg)
    exact = bool(re.search(r"exact:\s*true", arg))
    return first, (name.group(2) if name else regex_name.group(1) if regex_name else None), exact


def parse_locator(expr):
    """Parse a chained locator expression into segments [(method, first, name, exact)]."""
    segs = []
    for m in re.finditer(r"(getBy\w+|locator|filter|first|last|nth)\(((?:[^()]|\([^()]*\))*)\)", expr):
        method, arg = m.group(1), m.group(2)
        if method in ("first", "last", "nth", "filter"):
            segs.append((method, arg, None, False))
        else:
            segs.append((method, *split_args(arg)))
    return segs


def tokens(text):
    parts = re.split(r"[^a-z0-9]+", re.sub(r"([a-z])([A-Z])", r"\1 \2", text or "").lower())
    return [p for p in parts if p and p not in STOP]


def similarity(a, b):
    a, b = (a or "").strip().lower(), (b or "").strip().lower()
    if not a or not b:
        return 0.0
    if a == b:
        return 1.0
    ratio = difflib.SequenceMatcher(None, a, b).ratio()
    ta, tb = set(tokens(a)), set(tokens(b))
    overlap = len(ta & tb) / len(ta) if ta else 0
    contain = 0.9 if (len(min(a, b, key=len)) >= 3 and (a in b or b in a)) else 0
    if not overlap and not contain:
        ratio *= 0.7  # spelling-alike but different words (e.g. "Refunds" vs "Orders")
    return max(ratio, overlap * 0.9, contain)


# ---------- snapshot parsing ----------

LINE = re.compile(r'^(\s*)- (/?[\w-]+)(?: "((?:[^"\\]|\\.)*)")?((?: \[[^\]]*\])*)(?::\s*(.*))?$')


def parse_snapshot(md):
    m = re.search(r"```yaml\n(.*?)```", md, re.S)
    if not m:
        return []
    nodes, stack = [], []
    for raw in m.group(1).splitlines():
        lm = LINE.match(raw)
        if not lm:
            continue
        indent, role, name, attrs, value = lm.groups()
        if role.startswith("/"):
            continue
        depth = len(indent) // 2
        while stack and stack[-1]["depth"] >= depth:
            stack.pop()
        value = (value or "").strip().strip('"')
        node = {"role": role, "name": (name or "").replace('\\"', '"'), "value": value,
                "ref": (re.search(r"ref=(\w+)", attrs or "") or [None, ""])[1],
                "depth": depth, "ancestors": [dict(role=a["role"], name=a["name"]) for a in stack]}
        nodes.append(node)
        stack.append(node)
    return nodes


def text_of(n):
    return n["name"] or (n["value"] if n["role"] in ("text", "generic", "paragraph", "cell", "listitem") else "")


def container(n):
    for a in reversed(n["ancestors"]):
        if a["name"] and a["role"] in ("form", "dialog", "region", "navigation", "main", "table", "row",
                                       "group", "list", "listitem", "article", "banner", "complementary",
                                       "tabpanel", "menu", "toolbar"):
            return a
    return None


def q(s):
    return "'" + s.replace("\\", "\\\\").replace("'", "\\'") + "'"


def role_locator(n, style):
    if style == "label" and n["role"] in FORM_ROLES and n["name"]:
        return f"getByLabel({q(n['name'])})"
    if style == "text" and text_of(n) and n["role"] in ("text", "generic", "paragraph"):
        return f"getByText({q(text_of(n))})"
    if n["name"]:
        return f"getByRole({q(n['role'])}, {{ name: {q(n['name'])} }})"
    if text_of(n):
        return f"getByText({q(text_of(n))})"
    return f"getByRole({q(n['role'])})"


def scoped(n, nodes, loc):
    same = [x for x in nodes if x["role"] == n["role"] and x["name"] == n["name"] and text_of(x) == text_of(n)]
    if len(same) <= 1:
        return loc, True
    c = container(n)
    if c and sum(1 for x in same if container(x) == c) == 1:
        return f"getByRole({q(c['role'])}, {{ name: {q(c['name'])} }}).{loc}", True
    return loc, False


# ---------- matching ----------

def score(target, n):
    method, first, name, _ = target
    role_ok = lambda r: 1.0 if n["role"] == r else 0.6 if any(r in g and n["role"] in g for g in RELATED) else 0
    if method == "getByRole":
        rs = role_ok(first)
        if not rs:
            return 0
        if not name:
            return 0.5 * rs
        ns = similarity(name, n["name"])
        return 0.35 * rs + 0.65 * ns if ns >= 0.6 else ns * 0.6  # same role alone isn't a match
    if method == "getByLabel":
        return similarity(first, n["name"]) * (1.0 if n["role"] in FORM_ROLES else 0.5)
    if method == "getByPlaceholder":
        return similarity(first, n["name"]) * (0.9 if n["role"] in FORM_ROLES else 0.4)
    if method in ("getByText", "getByTitle", "getByAltText"):
        return similarity(first, text_of(n))
    if method in ("getByTestId", "locator"):
        # ids/classes/test ids: compare meaningful words with names, use role hints
        words = [w for w in tokens(first) if w not in ROLE_HINTS and len(w) > 1]
        hints = {ROLE_HINTS[w] for w in tokens(first) if w in ROLE_HINTS}
        if not words or not text_of(n):
            return 0
        s = similarity(" ".join(words), text_of(n))
        if hints:
            s = s * (1.0 if n["role"] in hints else 0.7)
        return s * 0.85  # never High on its own - attributes aren't in the snapshot
    return 0


def find_matches(target, nodes):
    method, first, name, exact = target
    out = []
    for n in nodes:
        if method == "getByRole" and n["role"] == first and name is not None:
            ok = n["name"] == name if exact else name.lower() in n["name"].lower()
            if ok:
                out.append(n)
        elif method == "getByLabel" and n["role"] in FORM_ROLES:
            if (n["name"] == first) if exact else first.lower() in n["name"].lower():
                out.append(n)
    return out


def failure_kind(msg):
    if "strict mode violation" in msg:
        return "Multiple matches"
    if re.search(r"not (visible|enabled|editable|stable)|intercepts pointer events|is disabled|"
                 r"outside of the viewport|detached", msg):
        return "Found but not actionable"
    if re.search(r"element\(s\) not found|Timeout .*exceeded|waiting for", msg):
        return "Not found"
    return None


def extract_locator(msg):
    m = re.search(r"^Locator:\s*(.+)$", msg, re.M)
    if m:
        return m.group(1).strip()
    m = re.search(r"strict mode violation:\s*(.+?) resolved to", msg)
    if m:
        return m.group(1).strip()
    waits = re.findall(r"waiting for (.+)$", msg, re.M)
    return waits[-1].strip() if waits else None


def find_definitions(repo, segs):
    target = next((s for s in reversed(segs) if s[0].startswith("getBy") or s[0] == "locator"), None)
    if not repo or not target:
        return []
    method, first, name, _ = target
    lit = re.escape(name if (method == "getByRole" and name) else first)
    pat = re.compile(rf"{method}\([^\n]*?['\"`]{lit}['\"`]")
    hits = []
    for f in glob.glob(os.path.join(repo, "**", "*.[tj]s"), recursive=True):
        if "node_modules" in f:
            continue
        try:
            with open(f, encoding="utf-8") as fh:
                for i, line in enumerate(fh, 1):
                    if pat.search(line):
                        hits.append(f"{os.path.relpath(f, repo)}:{i}")
        except (UnicodeDecodeError, OSError):
            pass
    return hits


def analyze_failure(test, msg, loc, ctx_path, repo):
    kind = failure_kind(msg)
    expr = extract_locator(msg)
    base = {"test": test, "location": loc, "old_locator": expr or "", "failure": kind or "Other",
            "suggested": "", "confidence": "", "matched": "", "context": "", "alternatives": "",
            "definitions": "", "action": ""}
    if not kind or not expr:
        base["action"] = "Not a locator failure — see Phase 7 or Phase 5"
        return base, False
    if kind == "Found but not actionable":
        base["action"] = ("Element exists but isn't ready (hidden, disabled, covered). Usually timing or "
                          "app state, not a locator change — check the trace.")
        return base, True
    segs = parse_locator(expr)
    target = next((s for s in reversed(segs) if s[0].startswith("getBy") or s[0] == "locator"), None)
    md = ""
    if ctx_path and os.path.exists(ctx_path):
        with open(ctx_path, encoding="utf-8") as f:
            md = f.read()
    nodes = parse_snapshot(md)
    base["definitions"] = ", ".join(find_definitions(repo, segs)[:5])
    if not nodes or not target:
        base["action"] = "No page snapshot saved — inspect the page with Playwright MCP (browser_snapshot)"
        return base, True
    style = {"getByLabel": "label", "getByPlaceholder": "label", "getByText": "text"}.get(target[0], "role")

    if kind == "Multiple matches":
        matches = find_matches(target, nodes) or [n for n in nodes if score(target, n) >= 0.95]
        options = []
        for n in matches:
            loc_s, unique = scoped(n, nodes, role_locator(n, style))
            c = container(n)
            note = "" if unique else "  (still ambiguous)"
            inside = ' — inside {} "{}"'.format(c["role"], c["name"]) if c else ""
            options.append(loc_s + note + inside)
        base.update(confidence="Choose element", matched=f"{len(matches)} elements match",
                    alternatives="\n".join(options) or "",
                    action=("The page now has several matching elements. Pick the one the test step "
                            "means, using its container; if they're identical, ask developers for a "
                            "data-testid rather than using nth()."))
        if options and all("still ambiguous" not in o for o in options):
            base["suggested"] = options[0].split(" — ")[0]
        return base, True

    ranked = sorted(((score(target, n), n) for n in nodes if n["role"] not in ("text",) or target[0] == "getByText"),
                    key=lambda x: -x[0])
    ranked = [(s, n) for s, n in ranked if s > 0.3][:4]
    expected = re.search(r'^Expected(?: string| substring)?:\s*"(.+)"$', msg, re.M)
    holder = None
    if expected:
        holder = next((n for n in nodes if expected.group(1) in text_of(n)), None)
    if (not ranked or ranked[0][0] < 0.45) and holder:
        c = container(holder)
        base.update(confidence="Low", matched=f'{holder["role"]} "{text_of(holder)}" shows the expected value',
                    context=f'inside {c["role"]} "{c["name"]}"' if c else "",
                    action=("The asserted value is on the page, but the element has no accessible name to "
                            "locate it by. Don't locate it by the value being asserted. Inspect it in the "
                            "browser and use a stable attribute, or ask developers for a data-testid."))
        return base, True
    if not ranked or ranked[0][0] < 0.45:
        base.update(confidence="Element missing", action=(
            "No similar element on the page. It may have been removed or moved to another step — "
            "check the release stories and Figma; if it should be there, this is a defect (Phase 5)."))
        return base, True
    best_s, best = ranked[0]
    loc_s, unique = scoped(best, nodes, role_locator(best, style))
    conf = "High" if best_s >= 0.8 else "Medium" if best_s >= 0.6 else "Low"
    if target[0] in ("getByTestId", "locator") and conf == "High":
        conf = "Medium"
    c = container(best)
    base.update(
        suggested=loc_s + ("" if unique else "  (not unique — add a container or data-testid)"),
        confidence=conf,
        matched=f'{best["role"]} "{text_of(best)}" (score {best_s:.2f})',
        context=f'inside {c["role"]} "{c["name"]}"' if c else "",
        alternatives="\n".join(f'{role_locator(n, style)} (score {s:.2f})' for s, n in ranked[1:]),
        action={"High": "Likely a renamed element — confirm the change is intended, then update.",
                "Medium": "Verify in the browser before updating.",
                "Low": "Weak match — inspect the page; the element may be gone (possible defect)."}[conf])
    if target[0] == "getByTestId":
        base["action"] += " Test ids aren't in the snapshot: check the element's current data-testid in the browser."
    return base, True


# ---------- reports ----------

def walk_results(data):
    stack = [(s, []) for s in data.get("suites") or []]
    while stack:
        s, titles = stack.pop()
        here = titles + ([s["title"]] if s.get("title") and s.get("title") != s.get("file") else [])
        for spec in s.get("specs") or []:
            for t in spec.get("tests") or []:
                results = t.get("results") or []
                if not results or t.get("status") in ("expected", "skipped", "flaky"):
                    continue
                r = results[-1]
                if t.get("expectedStatus") == "failed":
                    continue
                yield " › ".join(here + [spec["title"]]), r
        stack += [(c, here) for c in s.get("suites") or []]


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


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("reports", nargs="+")
    ap.add_argument("-o", "--output", required=True)
    ap.add_argument("--json-out")
    ap.add_argument("--repo")
    a = ap.parse_args()

    locator_rows, other_rows = [], []
    for path in a.reports:
        with open(path, encoding="utf-8") as f:
            data = json.load(f)
        for title, r in walk_results(data):
            err = r.get("error") or {}
            msg = ANSI.sub("", err.get("message") or "")
            loc = err.get("location") or {}
            loc_s = f"{os.path.relpath(loc['file'], a.repo) if a.repo else os.path.basename(loc['file'])}:{loc['line']}" \
                if loc.get("file") else ""
            ctx = next((x.get("path") for x in r.get("attachments") or [] if x.get("name") == "error-context"), None)
            if ctx and not os.path.isabs(ctx):
                ctx = os.path.join(os.path.dirname(os.path.abspath(path)), ctx)
            row, is_loc = analyze_failure(title, msg, loc_s, ctx, a.repo)
            (locator_rows if is_loc else other_rows).append(
                row if is_loc else {**row, "error": msg.splitlines()[0] if msg else ""})

    order = {"High": 0, "Medium": 1, "Choose element": 2, "Low": 3, "Element missing": 4, "": 5}
    locator_rows.sort(key=lambda r: (order.get(r["confidence"], 5), r["test"]))

    wb = Workbook()
    ws = wb.active
    ws.title = "Summary"
    ws["A1"] = "Locator Healing Suggestions"
    ws["A1"].font = Font(bold=True, size=14)
    c = Counter(r["confidence"] or r["failure"] for r in locator_rows)
    info = [("Reports analyzed", len(a.reports)),
            ("Locator failures", len(locator_rows)),
            ("  High confidence", c["High"]), ("  Medium confidence", c["Medium"]),
            ("  Low confidence", c["Low"]), ("  Choose element (multiple matches)", c["Choose element"]),
            ("  Element missing (possible defect)", c["Element missing"]),
            ("  Found but not actionable", c["Found but not actionable"]),
            ("Other failures (not locator)", len(other_rows)),
            ("", ""),
            ("Rule", "Suggestions only — nothing is changed until the tester approves. "
                     "Confirm each UI change is intended (release stories, Figma) before updating.")]
    for i, (k, v) in enumerate(info, 3):
        ws.cell(row=i, column=1, value=k).font = Font(bold=True)
        ws.cell(row=i, column=2, value=v)
    ws.column_dimensions["A"].width = 38
    ws.column_dimensions["B"].width = 90

    table(wb.create_sheet("Suggestions"),
          ["Test", "Failing Line", "Defined At", "Failure", "Old Locator", "Suggested Locator",
           "Confidence", "Matched Element", "Context", "Alternatives", "Next Action"],
          [[r["test"], r["location"], r["definitions"], r["failure"], r["old_locator"], r["suggested"],
            r["confidence"], r["matched"], r["context"], r["alternatives"], r["action"]] for r in locator_rows],
          [34, 22, 24, 16, 40, 46, 13, 28, 22, 40, 50], fill_cols=(6,))
    table(wb.create_sheet("Other Failures"), ["Test", "Failing Line", "Error"],
          [[r["test"], r["location"], r.get("error", "")] for r in other_rows], [40, 24, 90])
    wb.save(a.output)
    if a.json_out:
        with open(a.json_out, "w", encoding="utf-8") as f:
            json.dump({"locator_failures": locator_rows, "other_failures": other_rows}, f,
                      ensure_ascii=False, indent=2)
    print(f"{len(locator_rows)} locator failures ("
          + ", ".join(f"{k or 'n/a'} {v}" for k, v in c.items())
          + f"), {len(other_rows)} other failures. Written to {a.output}")


if __name__ == "__main__":
    main()
