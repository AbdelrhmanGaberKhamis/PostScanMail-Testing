# Phase 7: Flaky Test Detection

Goal: analyze repeated automation run results, find the scripts that have become unreliable, and flag them for review before they undermine confidence in the pipeline. A flaky test is one that passes and fails on the same code; the danger is that the team learns to ignore red builds, and then misses real regressions.

Investigation and fixes run best in **Claude Code** with the automation repo. The analysis itself works anywhere the run reports can be read.

## Step 1: Gather run results

- **CI reports (preferred):** Playwright JSON reports from the last runs on the same branch — ideally 10 or more runs, or the last two weeks. JSON is better than JUnit because it records retries: a test that failed and then passed on retry is flaky even if the build was green. JUnit XML files also work, but they hide retries and known-bug tests.
- **Repeat runs (Claude Code):** If history isn't available, run the suspect specs repeatedly, one report per run:
  ```bash
  for i in $(seq 1 10); do PLAYWRIGHT_JSON_OUTPUT_NAME=flaky-runs/run-$i.json npx playwright test <specs> --project=chromium --no-deps --reporter=json; done
  ```
  This uses the saved sign-in states from Phase 6; if they've expired, ask the tester to re-run the setup. `--repeat-each=10` in a single run is a quicker first check, but separate runs catch more, because they include fresh workers and fresh data.
- **Context:** The branch, and whether the app or test environment changed during the period (a deployment in the middle explains a test that went from passing to failing).

## Step 2: Run the analysis

```bash
python <skill-dir>/scripts/analyze_flaky_tests.py <reports folder or files> -o <flaky_analysis.xlsx> --json-out <flaky.json>
```

Options: `--min-runs` (default 5) is how many runs a test needs before it can be called Stable; `--env-threshold` (default 0.5) is the share of failing tests at which a whole run counts as an environment failure.

The script assigns each test a verdict:

- **Flaky:** Mixed passes and failures, or passed only on retry. Severity is High (failure rate ≥ 20%, or failed or retried in 2 of the last 5 runs), Medium (5–20%) or Low (under 5%).
- **Broken:** Failed in each of the last 3 runs. This isn't flakiness — either the product changed or regressed, or the script is out of date.
- **Expected failure:** Marked `test.fail()` for a known bug. If one starts reporting as a failure, the bug may have been fixed — check its Jira status and remove the marker.
- **Insufficient data / Stable:** Not enough runs to judge, or consistently passing.

Runs where most tests failed together are treated as environment outages and excluded, so one bad deployment doesn't brand the whole suite flaky. They're listed on the Runs sheet; mention them to the tester, since frequent outages are a pipeline problem in their own right.

The workbook has Summary, Flaky Tests, Broken Tests, All Tests, Run Matrix (pass/fail grid per run), Failure Signatures (identical errors grouped across tests) and Runs sheets.

## Step 3: Investigate the causes

The script's "likely cause" is a first guess from the error text. Confirm it for each High and Medium flaky test — and for every Broken test — by reading the spec, its page objects and, when available, the Playwright trace (`npx playwright show-trace <trace.zip>` from `test-results/`, or `--trace on` in a repeat run).

Look for the common causes:

- **Timing:** Fixed sleeps (`waitForTimeout`), assertions on values read too early (`expect(await locator.textContent())` instead of `await expect(locator).toHaveText()`), missing `await`, clicking before an animation or overlay finishes.
- **Locators:** Position-based or CSS chains (`nth()`, long selectors) that match different elements as data changes, or a locator matching more than one element.
- **Test data and isolation:** Tests sharing records, depending on run order, or colliding on fixed values (fix with unique data per test and cleanup). Failures that only happen with parallel workers point here.
- **Environment:** Slow or unstable test servers, third-party calls, rate limits. Look at the Failure Signatures sheet — the same network error across many tests is environmental, not a script problem.
- **Time and locale:** Date boundaries, time zones, and RTL or translated text.
- **Real intermittent product bugs:** Race conditions in the app itself. If the trace shows the app misbehaving (e.g. a duplicate request or a stale value), that's a defect, not a flaky script — it goes through Phase 5, with the run matrix as evidence.

For Broken tests, decide between a product regression (Phase 5 bug report) and an outdated script (the UI or flow changed on purpose — update the script and check the change against the story).

## Step 4: Flag for review

Present the findings to the tester as a ranked list:

- **PROJ-T20 Verify order total — Flaky, High:** Failed or retried in 5 of 11 runs; timeout waiting for the Pay button, which renders after the totals API returns. Suggested fix: wait on the totals response or the button's enabled state instead of the click timeout.

For each, recommend one action:

- **Fix now:** The cause is clear and the fix is small.
- **Quarantine:** The cause needs more investigation. Tag the test `@quarantine` and exclude it from the pipeline run (`--grep-invert @quarantine`) so it stops blocking builds, while it keeps running in a separate non-blocking job. Each quarantined test needs a tracking ticket, so quarantine doesn't become a graveyard.
- **Report as a product bug:** The trace shows the app misbehaving (Phase 5).
- **Rewrite or remove:** The test duplicates other coverage or can't be made stable as designed.

Don't edit, quarantine or delete any test, change the pipeline config, or create Jira tickets until the tester approves the specific action for each test. When the tester approves tracking tickets, show each one (summary, test, evidence, suggested fix, assignee — the automation engineer who owns the spec) before creating it, as in Phase 5. Use issue type Task with the label `flaky-test` unless the team says otherwise.

## Step 5: Fix and verify

For approved fixes (Claude Code):

1. **Apply the fix** to the script, following the Phase 6 rules (web-first assertions, role-based locators, independent data, no fixed sleeps). Fix the cause, not the symptom: raising timeouts or adding retries hides flakiness rather than removing it.
2. **Prove it:** Run the fixed test at least 20 times (`--repeat-each=20`, plus a run with several workers). It must pass every time before it's called fixed.
3. **Release from quarantine** only after the 20/20 run, and close the tracking ticket with the evidence.

Don't commit or push unless the tester asks; commit on a feature branch when they do.

## Step 6: Deliver and track

Send the workbook. In the reply, give the counts by verdict, the ranked flaky list with the recommended action for each, Broken tests with your read on the cause, any environment-outage runs, and the suite's pass-first-time rate (the share of test executions that passed without a retry — the number to watch over time).

If a regression catalog exists (Phase 9), offer to mark flaky and quarantined tests in it (`"flaky": true`, `"quarantined": true`). Phase 9 then plans them as manual test cases, so a regression run doesn't rely on an unreliable automated result.

Suggest re-running this analysis on a regular cadence (e.g. weekly on the main pipeline), so new flakiness is caught early.
