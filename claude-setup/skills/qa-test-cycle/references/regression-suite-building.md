# Phase 9: Intelligent Suite Building

Goal: for a release or sprint, find the existing test cases most likely to be affected by the new features, and organize them into structured, reusable regression sets — so the team runs the right tests instead of everything or a guess.

## Step 1: Gather inputs

Ask for these in one message, reusing anything already in the conversation:

- **Release scope:** The stories and bugs going into the release. Accept a Jira fix version, sprint name, JQL, or a list of keys, and fetch them from Jira.
- **Test case repository:** The existing test cases — a Zephyr export (CSV/XLSX) of the project's test repository, or the regression catalog from a previous run (see Step 6). It needs at least key, title, component/folder, labels and priority; steps help but aren't required.
- **Regression catalog (if one exists):** The `regression-catalog.json` from the last run. It holds the module dependency map, core flows and automation status, so this phase gets better each release.
- **Automation health (if available):** The latest flaky test analysis (Phase 7) and the locator change log `regression/locator-changes.md` (Phase 8). Flaky tests are planned as manual, and screens whose locators changed recently are UI areas in flux — treat them as `shared` impact at least when the release touches them.
- **Time budget (optional):** Hours available for manual regression, and the average minutes per manual test case if known (default 10). Automated test cases don't count against the budget.
- **Code changes (optional, Claude Code only):** Access to the application repo and the two release tags or branches to compare.

## Step 2: Analyze the impact of the release

Build a picture of what changed and what it touches. For each story and bug in scope:

- **Directly changed areas:** Its components, labels, epic, and the screens, APIs and data it changes (from the description, AC, gap analysis and RTM if available).
- **Integration points:** Other modules it calls or that consume its data — from linked issues, the description, and the catalog's dependency map.
- **Shared components:** Shared UI components, services, permissions or configuration it modifies, which can break unrelated screens.
- **Code changes:** With repo access, `git diff --stat <old>..<new>` mapped to modules gives the strongest evidence of impact; it often finds areas the stories don't mention.
- **Defect history:** Bugs per component in the last 90 days (JQL such as `project = PROJ AND issuetype = Bug AND component = "Payments" AND created >= -90d`). Areas with recent defects regress more often.

If the catalog has no dependency map yet, draft one from the stories and the test repository's components, show it to the tester to correct, and save it in the catalog.

Show the tester a short impact summary before selecting tests — changed areas, integration points and shared components, each with its evidence — and let them add areas they know are affected. Their knowledge of the system is often the best signal.

## Step 3: Assess each test case

For every test case in the repository, assign:

- **impact:** One of
  - `direct` — tests a changed feature or module
  - `integration` — tests a module that exchanges data or calls with a changed area
  - `shared` — uses a changed shared component, service, permission or configuration
  - `none` — no link found
- **reason:** One line explaining the link (e.g. "Checkout reads the discount codes changed in PROJ-210"). Every non-`none` impact needs a reason the tester can check.
- **core:** `true` for critical business flows that must work in every release (sign-in, the main transaction, payments). These form the Smoke set regardless of impact. Take them from the catalog; on the first run, propose them and let the tester confirm.
- **defects:** Recent bugs in the test case's component (from Step 2).
- **last_result:** The test case's latest execution result, if known (a recent failure raises the risk).
- **automated:** Whether a Playwright script exists, and its tags if so. If the catalog marks the test `flaky` or `quarantined` (Phase 7), set `automated` to false for this release so it's planned and run manually — an unreliable automated result shouldn't decide a regression verdict.

Test cases marked `defect_regression` in the catalog (Phase 12) don't need an impact assessment: they're always included as the Defect Regression set. Leave out any still marked `pending`, since their bug isn't fixed yet; check the bug's status in Jira, and clear `pending` when it's fixed.

Exclude the new stories' own test cases from this release's regression — they were run in Phase 4 — but add them to the catalog so they're regression candidates next time.

Don't mark everything `direct` to be safe; a suite that includes everything isn't a selection. When unsure between two levels, choose the lower one and say why in the reason, so the tester can raise it.

## Step 4: Build the suites with the script

Write the data to a JSON file in the scratchpad directory and run:

```bash
python <skill-dir>/scripts/build_regression_suite.py <suite.json> <output.xlsx> [--catalog-out <regression-catalog.json>]
```

JSON format:

```json
{
  "release": "v2.4 (Sprint 18)",
  "project": "PROJ",
  "scope": [{"key": "PROJ-210", "summary": "Discount codes at checkout", "type": "Story", "components": ["Checkout"]}],
  "changed_areas": [
    {"area": "Checkout", "kind": "direct", "evidence": "PROJ-210 changes discount calculation"},
    {"area": "Orders", "kind": "integration", "evidence": "Order totals read checkout discounts"}
  ],
  "budget_hours": 16,
  "minutes_per_manual_tc": 10,
  "module_dependencies": {"Checkout": ["Orders", "Payments", "Invoices"]},
  "test_cases": [
    {"key": "PROJ-T12", "title": "Verify order total with discount", "module": "Orders",
     "priority": "High", "labels": "Functional, Positive", "core": false, "automated": true,
     "tags": ["@regression"], "defects": 1, "last_result": "Passed",
     "impact": "integration", "reason": "Order total reads the discount changed in PROJ-210"}
  ]
}
```

The script scores each test case transparently — impact (direct 5, integration 3, shared 2), priority (Critical 3, High 2, Medium 1), recent defects (up to 3), last result Failed (+2) — and organizes them into:

- **Smoke:** All core test cases. Run first on every build; if Smoke fails, stop and report before running the rest.
- **Defect Regression:** Every test case created from a fixed bug (`"defect_regression": true`). Always included and never deferred, so fixed bugs are re-checked in every regression run. It's listed with its source bug on its own sheet.
- **Targeted Regression:** Impacted test cases, ranked by score into Must Run (score ≥ 8), Should Run (5–7) and Could Run (below 5).
- **Budget fit:** When a budget is given, manual test cases are taken Must → Should → Could until the hours run out. What doesn't fit is listed as Deferred, never silently dropped. Smoke, Defect Regression and Must Run test cases are never deferred; if they alone exceed the budget, the summary says so.
- **Not Selected:** Test cases with no impact, kept for the full regression before major releases.
- **Module sets:** Every test case grouped by module, as reusable sets the team can pull from in later releases.

The workbook has these sheets: Summary, Impact Analysis, Smoke, Defect Regression, Targeted Regression, Deferred, Not Selected, Module Sets, and Run Plan. The Run Plan splits the selected test cases into automated (with the Playwright `--grep` command) and manual (with the key list to add to a Zephyr test cycle).

If the script reports errors (unknown impact level, duplicate keys), fix the JSON and rerun.

## Step 5: Review with the tester

Send the workbook and summarize in the reply:

- **Scope:** Stories and bugs analyzed, and the changed areas found.
- **Suites:** Count and estimated manual hours for Smoke, Must Run, Should Run, Could Run and Deferred.
- **Automation:** How many selected test cases are automated, and the command to run them.
- **Judgement calls:** Impact levels you weren't sure about, and areas with no existing test cases (a coverage gap to raise — suggest Phase 2 for them).

Ask the tester to adjust: promote or demote test cases, change core flows, or correct the dependency map. Apply changes to the JSON and rerun. Don't create Zephyr test cycles or change Jira yourself unless the tester asks and confirms what will be created.

## Step 6: Save the catalog for next time

Once the tester approves, write the catalog with `--catalog-out`. It stores each test case's module, core flag, automation status and tags, the module dependency map, and the release history (when each test case was last selected and its result). Next release, the tester attaches it (or Claude Code reads it from the automation repo's `regression/` folder), so core flows and dependencies don't have to be rebuilt.

For automated test cases, offer to tag the Playwright specs so the suites can run by name: `@smoke` for core flows and `@reg-<module>` for module sets (e.g. `npx playwright test --grep "@reg-checkout|@reg-orders"`). Only edit the specs in Claude Code, and only after the tester agrees.

After the regression run, the results can go through Phase 4's report and Phase 5's bug reporting as usual, and their latest results feed back into the catalog.
