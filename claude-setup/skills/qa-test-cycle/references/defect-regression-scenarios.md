# Phase 12: Defect Regression Scenarios

Goal: turn every valid bug found in a release and its sprints into a regression test case, so the scenario that failed is re-checked in **every** regression run and the bug can't silently return.

## Step 1: Inputs

- **Scope:** The release (fix version) and/or sprints, and the team. Reuse the team clause from Phase 10.
- **Existing test repository:** The regression catalog (`regression-catalog.json`) and/or a Zephyr export of the project's test cases, used to avoid duplicates.
- **Defaults for the new test cases:** Feature/Module mapping (usually the bug's component), app context, and the test data and credentials to reference. Reuse what Phase 2 collected where possible.

## Step 2: Pull the bugs

Search Jira for the team's bugs in scope (`searchJiraIssuesUsingJql`, `view: "evidence"`, paging to the end):

`<team clause> AND issuetype in (Bug, Defect) AND (fixVersion = "<release>" OR sprint in (<sprint ids>))`

For each bug, collect its summary, description (steps to reproduce, expected and actual results), severity, priority, component, labels, linked story and test case, resolution, and status. Read the comments when the description is thin; the developer's fix note often states the exact condition that failed.

Sort them into:

- **Include:** Valid bugs that are fixed (Done status category, resolution not in the rejected set).
- **Pending:** Valid bugs still open. Draft their scenarios now, but mark them pending. They join the suite once the fix is verified, so the regression run doesn't fail on a known open bug.
- **Exclude:** Rejected bugs (Duplicate, Not a Bug, Won't Fix, Cannot Reproduce and similar). List them with the reason.

## Step 3: Check against existing coverage

Before writing anything new, check whether an existing test case already covers the failed scenario:

- **Already linked:** A test case that already names the bug key (in its title, labels or Zephyr coverage).
- **Same behaviour:** A test case in the same module whose steps and expected result check the exact behaviour the bug broke — not just the same screen.

When one exists, don't create a duplicate. Mark the existing test case as defect regression (`defect_regression: true`, add the bug key to `source_bug` and its labels), and note any step it needs strengthening to catch this bug.

Also merge bugs that share one root scenario (e.g. the same validation failing in two places) into a single test case covering both, listing all bug keys.

## Step 4: Write the scenarios

Write one test case per included bug (or merged group), following Phase 2's rules: 4–8 steps, measurable expected results, and real test data.

- **Title:** The correct behaviour, plus the bug key, e.g. "Verify discount is applied to the order total after editing the cart (PROJ-512)". State what should happen, not "Bug PROJ-512".
- **Preconditions:** The exact state the bug needed — role, data, configuration, feature flag. Bugs often hide in specific conditions, and dropping them makes the test pass without checking anything.
- **Steps:** Convert the bug's reproduction steps into verification steps. Add a step that checks the boundary or variant the fix touched, when the fix note mentions one.
- **Expected results:** The correct behaviour from the bug's expected result, the story's AC, or the Figma design. Never the buggy behaviour.
- **Priority:** Derived from severity on the four-level scale: Critical → Critical, High → High, Medium → Medium, Low → Low. For older bugs with Jira's legacy values, map Blocker → Critical, Major → High, Minor → Medium, Trivial → Low. Adjust if the user's default says otherwise.
- **Component:** The bug's component (Feature/Module).
- **Labels:** `Regression, Defect-Regression, <bug key>`, plus the test type (e.g. `Functional`, `API`).
- **JSON fields:** Keep `id`, `type`, `source_bug` (the bug key or keys) and `pending` (true for open bugs) in the JSON. The CSV script ignores them; the catalog uses them.

If a bug's description is too thin to write reliable steps, don't invent them. List it under "Needs detail" with what's missing, and ask the tester or the bug's reporter.

## Step 5: Tester review

Present a short list first: each bug → its new or existing test case title, and the Pending, Excluded and Needs-detail lists. Then build the CSV with the Phase 2 script:

```bash
python <skill-dir>/scripts/build_zephyr_csv.py defect-regression-<scope>.json Defect_Regression_<scope>.csv
```

The CSV contains only the new test cases, so nothing already in Zephyr gets re-imported. Wait for the tester to review, edit or add cases, as in Phase 2 Step 6. Apply changes to the JSON and rebuild.

## Step 6: Add them to the regression suite

Once the tester confirms, and they've imported the CSV into Zephyr and shared the new keys:

- **Update the regression catalog:** Add the new test cases with their Zephyr keys, `module`, `priority`, `defect_regression: true`, `source_bug`, `pending` and `automated: false`. Mark the reused existing test cases too.
- **Phase 9 includes them every time:** Test cases marked `defect_regression` form the **Defect Regression** set, which is included in every regression run regardless of impact and never deferred for budget. Pending ones are left out until their bug is verified fixed. Clear `pending` when that happens; the next Phase 9 or Phase 12 run checks the bug status.
- **Offer automation:** Recommend automating defect regression test cases (Phase 6), since they run every time. Automated ones take no manual budget, and they catch a returning bug in the pipeline before the regression cycle starts. Put the bug key in the Playwright test's annotations and tag it `@defect-regression`.

## Step 7: Deliver

Send the CSV, and the updated catalog file if it was written here. In the reply, list:

- **Added:** New test cases, grouped by component.
- **Reused:** Existing test cases now marked as defect regression, with any strengthening suggested.
- **Pending:** Scenarios waiting for their bug fix.
- **Excluded / Needs detail:** With reasons.
- **Suite growth:** The total size of the defect regression set and its manual effort.

The defect regression set grows every release, and the user wants it run in every regression. When its manual effort becomes a large share of the regression budget, say so and recommend automating the oldest stable scenarios first. Don't retire scenarios unless the user decides to.
