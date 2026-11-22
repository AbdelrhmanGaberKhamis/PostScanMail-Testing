# Phase 4: Test Case Execution

Goal: execute the finalized test cases against the application using the Playwright MCP browser tools, compare the UI with the Figma design when one is provided, and deliver a pass/fail list plus an execution report.

## When to start

Only start when the user explicitly says to execute, e.g. "execute task PROJ-123". Never start execution on your own because a story looks ready — the tester decides when the build is deployed and testable.

## Step 1: Check the Jira status

Fetch the story from Jira and check its status.

- **Status is "Ready for Testing":** Continue. Match the name case-insensitively, since workflows differ slightly ("Ready for testing", "READY FOR TESTING").
- **Any other status:** Stop. Tell the user the current status and that execution waits until the story is Ready for Testing. Only continue if the user explicitly says to run anyway (e.g. a pre-release smoke check), and record that override in the report.
- **Jira not reachable or the user pasted the story text:** Ask the user to confirm the story is Ready for Testing before continuing.

Don't change the Jira status yourself.

## Step 2: Gather what's needed

- **Test cases:** The final test case JSON from Phase 2 (after tester review). If Phase 2 happened in another conversation, ask for the final CSV or a Zephyr export and rebuild the list from it, keeping the TC ids or Zephyr keys.
- **Environment URL:** The test or staging URL to run against. If it looks like production, stop and confirm with the user — test cases create and change data.
- **Figma design (optional):** A Figma link with a node id for each screen to compare. If the link has no `node-id`, ask for the node-specific link.
- **Signed-in session:** See "Credentials and sign-in" below.

## Credentials and sign-in

Claude can't type passwords, API keys or tokens into a site, and can't create accounts or make payments, unless the site runs on a local development host (localhost, 127.0.0.1, *.localhost, *.test). This applies even to test accounts and even when the tester asks. Plan around it rather than discovering it mid-run:

- **Signing in:** Open the environment in the Playwright browser and ask the tester to sign in themselves in that browser window for each role needed. Then continue in that session. If the run needs a different role, pause and ask the tester to switch accounts.
- **Steps that type credentials:** Test cases whose steps enter a password or token (login, change password, API key forms) are marked **Manual** in the execution plan, with the steps listed for the tester. The exception is a local development host, where test credentials can be entered as normal.
- **Account creation, payments and real messages:** Registration flows, real payments and actions that email or message real people are marked **Manual**, unless the environment is a local development host or a payment provider's test mode on one.

## Step 3: Present the execution plan and get a go-ahead

Before touching the app, show a short plan:

- **Environment:** The URL and the roles that need signing in.
- **Automated:** The test cases Claude will run in the browser.
- **Manual:** The test cases the tester needs to run, each with the reason (credential entry, DB access, load testing, subjective usability check).
- **Figma comparison:** Which screens will be compared, or "No design provided".

Ask the tester to confirm. Their go-ahead covers the form submissions and actions inside the listed test cases on this test environment; anything outside the test case steps still needs its own confirmation.

What can run in the browser:

- **Functional:** Yes.
- **API:** Yes when the request can be observed during the UI flow (`browser_network_requests` / `browser_network_request`) or sent with `browser_evaluate` using `fetch` within the signed-in session's cookies. If the request needs a separate token or key typed in, it's Manual.
- **Database:** No — there's no database tool here. Mark Manual and list the queries the tester should run.
- **Performance:** Single-user timings only (page load and API response times from the network log or `performance` entries via `browser_evaluate`). Concurrent-load test cases are Manual.
- **Usability:** Objective checks (labels, messages, navigation, responsiveness at the stated sizes via `browser_resize`) run in the browser; checks that need human judgement are marked "Needs manual review" with what you observed.

## Step 4: Execute

Work through the test cases in the order of the plan. For each test case:

1. **Set up the precondition:** Navigate to the starting point and confirm the precondition holds. If it can't be met (missing data, wrong role, environment down), mark the test case **Blocked** with the reason and move on.
2. **Run each step:** Use `browser_snapshot` to find elements (more reliable than screenshots for acting), then act with `browser_click`, `browser_type`, `browser_fill_form`, `browser_select_option`, `browser_press_key` and so on. Use `browser_wait_for` rather than assuming the page has loaded.
3. **Verify the expected result:** Check the specific observable outcome stated in the test case — message text, URL, field value, element state, status code, response time — and record the actual result. Don't mark a step Passed without evidence for that exact expectation.
4. **Capture evidence:** On any failure, take a screenshot named `<TC id>_step<n>.png` with `browser_take_screenshot`, and check `browser_console_messages` for errors. Take a screenshot at the end of each passed test case too, named `<TC id>_pass.png`.
5. **Decide the test case result:**
   - **Passed:** Every step passed.
   - **Failed:** At least one step's actual result didn't match the expected result. Keep running the remaining steps if possible so the report shows the full picture; mark steps that can't run after the failure as Not Executed.
   - **Blocked:** Couldn't be executed because of a precondition, environment or dependency problem — not a product defect in this story.
   - **Manual:** Handed to the tester per the plan.

Avoid `browser_run_code_unsafe`; the standard tools are enough.

When a result is ambiguous (e.g. the wording differs slightly from the expected text), record it as Failed with a note rather than quietly passing it — the tester can override.

## Step 5: Compare with Figma (when provided)

For each screen in scope, get the design with the Figma tools (`get_screenshot` with the file key and node id) and a Playwright screenshot of the same screen at the design's width. Compare:

- **Layout:** Element order, alignment, spacing and grouping
- **Content:** Labels, headings, button text, placeholder text, icons
- **Styling:** Colours, font sizes and weights, borders, states (disabled, error, hover where visible)
- **Missing or extra elements**

Record each difference as a UI deviation with the screen, element, expected (Figma) and actual (app), and a severity (High: missing or wrong functional element; Medium: noticeable visual difference; Low: minor spacing or colour shade). UI deviations are reported separately and don't fail a functional test case unless that test case's expected result is about the UI.

## Step 6: Build the report with the script

Write the results to a JSON file in the scratchpad directory and run:

```bash
python <skill-dir>/scripts/build_execution_report.py <results.json> <output.xlsx>
```

JSON format:

```json
{
  "story_id": "PROJ-123",
  "story_title": "User login",
  "jira_status": "Ready for Testing",
  "status_override": "",
  "environment": "https://staging.example.com",
  "build": "",
  "executed_by": "Claude (Playwright MCP)",
  "figma": "https://figma.com/design/...",
  "results": [
    {
      "id": "TC-01", "key": "", "title": "Verify login succeeds with valid credentials",
      "type": "Functional", "priority": "High", "covers": ["AC-01"],
      "status": "Passed", "execution": "Automated", "notes": "",
      "steps": [
        {"step": "Click Login", "expected": "Redirected to Dashboard", "actual": "Redirected to /dashboard", "status": "Passed", "evidence": ""}
      ]
    }
  ],
  "ui_deviations": [
    {"screen": "Login", "element": "Login button", "expected": "Primary blue #1F6FEB", "actual": "Grey #9E9E9E", "severity": "Medium"}
  ]
}
```

- **status:** Passed, Failed, Blocked, Manual or Not Executed.
- **execution:** Automated or Manual.
- **step status:** Passed, Failed, Blocked or Not Executed. Manual test cases can have an empty steps list.

The workbook has four sheets:

- **Summary:** Story, environment, Jira status, counts and pass rate (passed ÷ executed), results by test type, and the number of UI deviations.
- **Results:** One row per test case with status, failed step and notes.
- **Step Details:** Every executed step with expected, actual, status and evidence file.
- **UI Deviations:** The Figma comparison findings (or a note that no design was provided).

## Step 7: Deliver

Send the workbook. Screenshots are saved on the tester's computer in the Playwright output folder; say where they are rather than re-sending them.

In the reply, give the pass/fail list in this format, in test case order:

- **TC-01 Verify login succeeds with valid credentials:** Passed
- **TC-04 Verify error for wrong password:** Failed — step 3 showed "Invalid data" instead of "Incorrect password"
- **TC-07 Verify order is saved in DB:** Manual — DB access needed

Then one line with the totals and pass rate, and one line on UI deviations if any.

If an RTM was built in Phase 3 from the same test cases, rebuild it with each test case's `execution` field set to its result, so the RTM's Execution Status column is filled in. Send the updated RTM with the report.

End by asking the tester to run the Manual test cases and send their results, so the report and RTM can be completed. Then offer to draft Jira bug reports for the failed test cases (only create them in Jira after the user confirms).
