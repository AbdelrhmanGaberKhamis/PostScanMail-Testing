# Phase 6: Automation Script Generation

Goal: turn the executed test cases of a story into maintainable Playwright Test scripts, using Claude Code to write and run the code and the Playwright MCP browser to explore the real app and pick reliable locators.

This phase runs in **Claude Code** (it needs the automation repository and a terminal). If the request comes in a chat without repository access, say that this phase runs in Claude Code and offer to prepare the list of automation candidates instead.

## Step 1: Gather inputs

- **Test cases:** The final test case JSON from Phase 2, or the Zephyr CSV/export. Keep the TC ids and Zephyr keys.
- **Execution results:** The Phase 4 results (which test cases passed, failed, or were manual) and any bug keys from Phase 5.
- **Repository:** The automation repo path. If none exists yet, set one up (Step 3).
- **Environment:** The base URL of the test environment, and the roles the tests need.
- **API details:** Base URL and auth method for API test cases, if they're being automated.

## Step 2: Choose what to automate

Show the tester a short candidate list before writing code, grouped as:

- **Automate:** Functional UI and API test cases with deterministic, observable expected results. Prefer High/Critical priority and flows that will be re-run in regression.
- **Automate as expected-to-fail:** Test cases that failed in Phase 4 with a confirmed bug. Script the correct expected behaviour and mark the test with `test.fail()` and the bug key, so it starts passing the day the bug is fixed. Never weaken an assertion to match buggy behaviour.
- **Don't automate (yet):** Database checks (unless the repo already has a DB client and read-only access), concurrent-load performance tests (better in a load tool such as k6 or JMeter), subjective usability checks, and one-off test cases with little regression value. Give the reason for each.

Wait for the tester to confirm the list.

## Step 3: Set up the framework (first run only)

If the repo has no Playwright setup, scaffold one from the templates in `assets/playwright-starter/` and adapt names to the project:

- **Stack:** Playwright Test with TypeScript (`npm init playwright@latest` or install `@playwright/test` and copy the templates).
- **Structure:** `tests/<module>/<story-key>.spec.ts` for specs, `pages/` for page objects, `fixtures/` for shared fixtures, `test-data/` for data files, `auth/` for saved sign-in states (git-ignored).
- **Config:** `playwright.config.ts` reads `BASE_URL` and other settings from environment variables (`.env`, git-ignored, with `.env.example` committed). Reporters: HTML for people, JUnit XML for CI and Zephyr result import.
- **Sign-in:** An `auth.setup.ts` project signs each role in once and saves the browser state to `auth/<role>.json`; test projects reuse it through `storageState`.

If the repo already exists, read its config, a few existing specs and page objects first, and follow its conventions (naming, folder layout, fixtures, assertion style) rather than the templates.

## Credentials

Credentials never appear in code, test data files or commits. Scripts read them from environment variables (`process.env.ADMIN_EMAIL`, `process.env.ADMIN_PASSWORD`), and `.env.example` lists the variable names with empty values.

Claude can't type passwords into a non-local site, and also doesn't run the sign-in step that submits them. So:

- **The tester fills in `.env`** and runs the auth setup once (`npx playwright test --project=setup`) to create the saved sign-in states. Re-run it when sessions expire.
- **Claude runs the test projects** using the saved states (`npx playwright test --project=chromium --no-deps`), so its runs never submit credentials. If a saved state is missing or expired, ask the tester to re-run the setup.
- **When exploring with Playwright MCP,** ask the tester to sign in in the MCP browser window, as in Phase 4.
- **On a local development host** (localhost, 127.0.0.1, *.localhost, *.test), test credentials from the project's seed or example files can be used directly.

Test cases whose purpose is the login itself (wrong password, lockout) are still automated. The tester runs them as part of the normal suite, since they submit credentials.

## Step 4: Explore the app for locators

For each test case, walk through its steps in the Playwright MCP browser with `browser_snapshot` to see the real accessibility tree, and choose locators in this order of preference:

1. `getByRole` with an accessible name (e.g. `getByRole('button', { name: 'Save' })`)
2. `getByLabel` and `getByPlaceholder` for form fields
3. `getByTestId` when the app has `data-testid` attributes
4. `getByText` for static content
5. CSS selectors only as a last resort — never XPath or long, position-based chains

If a key element has no stable locator, note it in the delivery so the tester can ask developers for a `data-testid`.

## Step 5: Write the scripts

Use page objects for screens and keep specs readable as the test case. Each test maps to exactly one test case:

```ts
test('PROJ-T45 Verify error message for wrong password', {
  tag: ['@functional', '@negative', '@regression'],
  annotation: [{ type: 'requirement', description: 'AC-02' }, { type: 'testcase', description: 'TC-04' }],
}, async ({ page }) => {
  const login = new LoginPage(page);
  await test.step('Open the login page', async () => {
    await login.goto();
    await expect(login.heading).toBeVisible();
  });
  // one test.step per test case step, with the step's expected result as the assertion
});
```

Rules that keep the suite reliable:

- **Titles:** Start with the Zephyr key (or TC id) followed by the exact test case title, so results map back to Zephyr and the RTM.
- **Steps:** One `test.step` per test case step, named after the action, with assertions for that step's expected result.
- **Tags:** Test type, scenario type, and `@smoke` / `@regression` where the tester agreed. Regression runs will filter on these.
- **Assertions:** Web-first assertions (`await expect(locator).toHaveText(...)`) that check the exact expected result from the test case. No `waitForTimeout` or fixed sleeps.
- **Independence:** Each test sets up its own data and doesn't depend on another test's order or results. Use unique values (e.g. a timestamp suffix) for data that must not collide, and clean up data the test creates where the app allows it.
- **Test data:** Values go in `test-data/<module>.ts` or `.json`, never inline credentials.
- **API tests:** Use Playwright's `request` fixture with the base URL from config. Assert status codes, key response fields and error bodies. Auth headers come from environment variables or the saved sign-in state.
- **Known bugs:** `test.fail(true, 'PROJ-456: wrong error message')` at the top of the test, plus a `bug` annotation.

## Step 6: Run and stabilize

1. **Type-check and run** the new specs: `npx playwright test tests/<module>/<story-key>.spec.ts --project=chromium --no-deps`.
2. **Check for flakiness:** Run them again with `--repeat-each=3`. A test that passes only sometimes isn't done.
3. **Fix the script, not the expectation:** When a test fails, use the trace (`--trace on`) and the MCP browser to find out why. Fix locators, waits or data. If the failure is a real product defect not yet reported, stop and tell the tester; that goes through Phase 5.
4. **Leave expected-to-fail tests failing:** Tests marked with `test.fail()` should report as expected failures.

## Step 7: Deliver

Don't commit or push unless the tester asks. When they do, commit on a feature branch with a message naming the story, and don't push without confirmation.

In the reply, give:

- **Coverage:** Each test case and its outcome, e.g. "**PROJ-T45 Verify error message for wrong password:** automated in `tests/login/PROJ-123.spec.ts`, passing 3/3".
- **Not automated:** Each skipped test case with the reason.
- **Follow-ups:** Missing `data-testid`s, expired sign-in states, or anything else the tester needs to act on.
- **How to run:** The command to run the story's tests and the HTML report location.

If the RTM from Phase 3 is available, offer to add the automation status to each test case's notes and rebuild it.
