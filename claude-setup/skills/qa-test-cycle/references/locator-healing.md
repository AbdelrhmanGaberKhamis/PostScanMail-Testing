# Phase 8: Self-healing Locator Suggestions

Goal: when minor UI changes break automation scripts, suggest the updated locator — with evidence and a confidence level — instead of letting the scripts fail or be quietly patched, so the suite stays stable across releases.

This phase runs in **Claude Code** with the automation repo, because the fixes are code changes and need the test artifacts.

## Why suggestions, not runtime auto-healing

Some tools "self-heal" at runtime: when a locator fails, they click the closest-looking element and let the test pass. That can make a test click the wrong button, or pass when a button the user needs has disappeared — exactly the kind of regression the suite exists to catch. This phase heals the **script**, not the run:

- **The run still fails:** The failure is reported as usual, so nothing slips through silently.
- **Claude proposes the change:** The new locator comes with the evidence behind it and a confidence level.
- **A person approves it:** The tester confirms the UI change was intended before the script is updated.

If the team asks for runtime fallback locators, explain this trade-off and recommend against it.

## Step 1: Collect the failures

Use the Playwright JSON report of the failing run (CI artifact or a local run with `--reporter=json`). Keep the `test-results/` folder from the same run: on each failure Playwright saves `error-context.md`, which contains a snapshot of the page at the moment of failure — the main evidence for healing. Traces (`trace.zip`) help with the harder cases.

Typical triggers: a pipeline run after a deployment fails with "element(s) not found", locator timeouts or "strict mode violation"; or Phase 7 reports Broken tests with a Locator cause.

## Step 2: Generate suggestions

```bash
python <skill-dir>/scripts/heal_locators.py <report.json> -o <locator_healing.xlsx> --json-out <healing.json> --repo <automation repo>
```

For each failed test, the script reads the error and page snapshot, then:

- **Classifies the failure:** Not found, Multiple matches (the locator now matches several elements), Found but not actionable (exists, but hidden, disabled or covered — usually timing or app state, so it goes to Phase 7 instead), or not a locator failure at all.
- **Matches the old locator to the current page:** It compares role, accessible name, label and text, and proposes a role-based locator following the Phase 6 preference order.
- **Rates confidence:**
  - **High:** A clear rename, e.g. "Pay" → "Pay now" or "Expiry" → "Expiry date".
  - **Medium:** Likely, but needs a browser check (all test-id and CSS cases, since attributes aren't in the snapshot).
  - **Low:** A weak match.
  - **Choose element:** Several elements match, so the right one has to be picked.
  - **Element missing:** Nothing similar remains on the page.
- **Finds where to fix it:** With `--repo`, it lists where the old locator is defined. That's often a page object rather than the failing line, and fixing the definition fixes every test that uses it.

It never edits code, and it won't suggest locating an element by the very value a test asserts (that would make the assertion meaningless).

## Step 3: Verify each suggestion

Treat the script's output as a first pass. For each suggestion:

1. **Check the change was intended.** Look at the release's stories in Jira (by fix version or sprint) and the Figma design. A label renamed in the story or design is a script update; a label that contradicts the AC or design is a product defect, and goes to Phase 5 — the script stays as it is.
2. **Element missing:** Treat as a possible defect first. Check whether the element moved to another step or screen (a flow change in a story), and only then rework the script. If it should still be there, raise a bug.
3. **Medium, Low and Choose element:** Open the page in the Playwright MCP browser (the tester signs in, as in Phase 4), take a `browser_snapshot`, and confirm the right element. For test ids and attributes, read them with `browser_evaluate` (read-only, e.g. listing `[data-testid]` values near the element). For multiple matches, pick the element the test step means — the one in the right container — and scope the locator to that container. Use `nth()` only if the elements are truly identical, and then also request a `data-testid`.
4. **Check the scope of the change:** Search the repo for other uses of the same element (the "Defined At" column) so one update covers them all.

## Step 4: Present the suggestions for approval

Show the tester a list, highest confidence first:

- **PROJ-T30 Pay with card — High:** `pages/CheckoutPage.ts:12` — `getByRole('button', { name: 'Pay' })` → `getByRole('button', { name: 'Pay now' })`. Button renamed in PROJ-210 (matches Figma).
- **PROJ-T35 Refund link — Element missing:** No Refunds link on the page and no story removes it — likely defect, suggest raising a bug.

Group by page object, so the tester sees each change once even when many tests use it. Then stop and wait: don't edit any file until the tester approves the specific change. Approval of one suggestion doesn't cover the others.

## Step 5: Apply and verify

For each approved change:

1. **Update the definition**, preferably in the page object, keeping the Phase 6 locator rules (role and label first, scoped by container, no XPath or generated classes).
2. **Run every test that uses it**, not just the one that failed, three times (`--repeat-each=3`). They must all pass.
3. **Run the rest of that module's specs** once, to catch side effects.
4. **Log the change** in `regression/locator-changes.md` (date, page object, old → new, reason, story key). If the same element needs healing again within a few releases, that's the signal to ask developers for a stable `data-testid` — say so in the delivery.

Don't commit or push unless the tester asks; commit on a feature branch when they do.

## Step 6: Prevent the next break

Scan the automation code for fragile locators that are likely to fail on the next UI change:

```bash
python <skill-dir>/scripts/lint_locators.py <automation repo> -o <locator_lint.xlsx>
```

It flags these patterns:
- **High:** XPath and generated class names.
- **Medium:** Position-based locators, deep CSS chains and plain id/class selectors.
- **Low:** Long or exact text matches and fixed waits.

Offer to refactor the High findings with the same approve → apply → verify loop, and to draft a short list of `data-testid` requests for developers where no stable role or label exists.

## Step 7: Deliver

Send the healing workbook (and the lint workbook if run). In the reply, list:

- **Updated:** Each applied change and its test results.
- **Raised as defects:** Each locator failure that turned out to be a product issue, with the bug key if Phase 5 was run.
- **Waiting:** Suggestions still awaiting approval or a browser check.
- **Follow-ups:** `data-testid` requests and repeat-offender elements.

If the regression catalog exists, offer to note healed tests in it, so Phase 9 can see which areas churn most between releases.
