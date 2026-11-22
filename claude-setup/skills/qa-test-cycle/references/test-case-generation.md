# Phase 2: Test Case Generation

Goal: produce detailed, import-ready test cases in a CSV file for Jira Zephyr, covering Functional, API, Database, Performance and Usability testing with positive, negative, boundary and edge-case scenarios.

This phase normally follows Phase 1. If a gap analysis was done earlier in the conversation, use the PO/BA answers the user shared to shape the test cases, and don't write test cases that depend on a gap that is still open without saying which assumption you used.

## Step 1: Collect inputs (when the user says "generate TCs" or similar)

Ask for the inputs below in a single message before generating anything. Use the AskUserQuestion tool only for the multiple-choice items (default priority, which test types to cover); ask for the free-text items in plain text. If something was already given in the conversation (e.g. the story from Phase 1), say you'll reuse it instead of asking again.

- **User story:** Jira story ID or the pasted story text. Fetch the Jira story the same way as in Phase 1.
- **Feature/Module:** The feature name — used for the Component column.
- **App context:** A short description of the app (platform, user types, domain).
- **Default priority:** Critical / High / Medium / Low.
- **Happy scenario steps:** The main flow as the user performs it today, step by step. This keeps test steps aligned with the real UI rather than guessed screens.
- **Test data and credentials:** Accounts for every user role and platform involved (web, mobile, admin panel, etc.).
- **API details (for API test cases):** Base URL, endpoints, methods, auth method and sample request/response if available.
- **DB access (for Database test cases):** DB type and read-only credentials or connection details, plus the main tables involved if known.
- **Test types to cover:** Functional, API, Database, Performance, Usability (default: all for which inputs exist).

If API or DB details aren't provided, skip that test type and say so in one line rather than inventing endpoints, table names or credentials. Placeholders in test data are only acceptable for values the user explicitly said are unknown, and should be marked clearly, e.g. `<API_TOKEN>`.

## Step 2: Propose the test case titles

Draft the list of titles and show it to the user for approval before writing the steps, because changing titles is cheap and rewriting full steps is not. Group titles by test type and keep them in the natural lifecycle order of the feature.

For each relevant test type, cover:

- **Positive:** Happy path and valid alternate flows.
- **Negative:** Invalid inputs, unauthorized roles, missing required data, failed dependencies.
- **Boundary:** Min/max lengths and values, limits, just-inside and just-outside values.
- **Edge cases:** Concurrency, double submission, session expiry, empty states, special characters, RTL/Arabic text, time zones — only where the story makes them relevant.

What each type typically checks:

- **Functional:** UI flows and business rules from the story and the gap analysis answers.
- **API:** Status codes, response schema and values, validation errors, auth/permission errors, idempotency where relevant.
- **Database:** Records created/updated/deleted correctly, field values and formats, relationships, audit fields, no orphan or duplicate records. Use read-only queries only.
- **Performance:** Response time for key actions under a stated load, page load time, behaviour with large data sets. State the target in the expected result (e.g. "responds within 2 seconds for 100 concurrent users"); if the user didn't give targets, use a reasonable one and label it as assumed.
- **Usability:** Clarity of messages, labels and navigation, consistency, responsiveness on the platforms in scope, accessibility basics.

Write titles that state the behaviour being verified, e.g. "Verify login fails with an incorrect password" rather than "Login test 3". Let the user add, remove or rename titles; then generate exactly the approved titles.

Number the requirements while drafting titles, because Phase 3 (RTM) traces every test case back to them:

- **Story AC:** Use the story's own AC numbers if it has them; otherwise number them AC-01, AC-02… in the order they appear.
- **Gap-analysis additions:** AC the PO/BA accepted from Phase 1 get AC-G01, AC-G02…
- **Implied requirements:** Non-functional or flow requirements that come from the happy scenario or app context rather than an explicit AC get REQ-01, REQ-02…

Show the requirement IDs each title covers next to it in the title list (e.g. "TC-03 Verify login fails with an incorrect password — AC-02"), so the tester can see coverage while approving.

## Step 3: Write each test case

For each approved title:

- **Title:** The exact approved title.
- **Preconditions:** 1–2 sentences of everything that must be true before the test (user role, logged-in state, existing data, environment). All precondition information goes in the Precondition column only — never move it into Step, Test Data or other columns.
- **Steps:** 4–8 steps. Each step has an action, its own test data and its own expected result.
- **Test Data:** Actual example values for that step (e.g. `email: test@email.com, password: Test@1234`), using the credentials and data the user provided. If a step needs no data, write `N/A`.
- **Expected Result:** Measurable and observable — a specific message text, status code, field value, record count, time limit or UI state. Avoid "works correctly" or "verify it works".
- **Priority:** Critical / High / Medium / Low. Start from the user's default and raise or lower it when the case clearly warrants (e.g. security or payment failures → higher; cosmetic usability → lower).
- **Component:** The Feature/Module name.
- **Traceability (JSON only):** An `id` (TC-01, TC-02…) and a `covers` list of requirement IDs. These aren't CSV columns; the CSV script ignores them, and Phase 3 uses them to build the RTM.
- **Labels:** Test type plus scenario type, e.g. `Functional, Negative` or `API, Boundary`.

Steps must be specific: name the screen, field, button or endpoint, and the exact input. Cover the happy path and any edge case the title implies.

## Step 4: Build the CSV with the script

Write the test cases to a JSON file in the scratchpad directory, then run the bundled script, which enforces the Zephyr row layout and validates the content:

```bash
python <skill-dir>/scripts/build_zephyr_csv.py <input.json> <output.csv>
```

JSON format:

```json
[
  {
    "id": "TC-01",
    "covers": ["AC-01"],
    "type": "Functional",
    "title": "Verify login succeeds with valid credentials",
    "preconditions": "User account test@email.com exists and is active. User is on the login page.",
    "priority": "High",
    "component": "Login",
    "labels": "Functional, Positive",
    "steps": [
      {"action": "Enter email in the Email field", "data": "email: test@email.com", "expected": "Email is displayed in the field with no validation error"},
      {"action": "Enter password in the Password field", "data": "password: Test@1234", "expected": "Password is masked"}
    ]
  }
]
```

The script produces this layout, which matches the user's Zephyr import format:

| Row | Name | Precondition | Step | Test Data | Expected Result | Priority | Component | Labels |
|---|---|---|---|---|---|---|---|---|
| TC first step | Title | Full precondition | Step 1 action | Step 1 data | Step 1 expected | Priority | Module | Labels |
| TC step 2..N | empty | empty | Step action | Step data | Step expected | empty | empty | empty |
| Next TC first step | Title | Full precondition | Step 1 action | Step 1 data | Step 1 expected | Priority | Module | Labels |

The script rejects test cases with fewer than 4 or more than 8 steps, empty actions or expected results, or an invalid priority. If it reports errors, fix the JSON and rerun — don't hand-edit the CSV. It writes UTF-8 with a BOM so Arabic text opens correctly in Excel.

## Step 5: Deliver

Send the CSV file to the user. In the reply, give a short summary only: the number of test cases per test type, any test types skipped and why, and any assumptions used (e.g. assumed performance targets or open gaps). Don't paste the full CSV into the chat.

Keep the JSON file — it's the source for any changes and for the RTM in Phase 3.

## Step 6: Wait for tester review

Generation isn't finished until the tester has verified the test cases. End the delivery message by asking the tester to review them and say whether they want to:

- **Edit test cases:** Change steps, data, expected results or priorities.
- **Add test cases:** New scenarios they think are missing.
- **Remove test cases:** Ones that are out of scope or duplicated.

Then stop and wait. Don't move on to Phase 3 until the tester confirms the test cases are final.

When changes come in:

- **Apply them to the JSON, not the CSV:** Update the JSON and rerun the script so the layout and validation rules still hold.
- **New test cases follow the same rules:** 4–8 steps, measurable expected results, real test data, and an `id` continuing the sequence (e.g. TC-15 onward) with its `covers` list.
- **Deliver two files when cases are added:** The full updated CSV, and an additions-only CSV containing just the new test cases, so the tester doesn't re-import cases already in Zephyr.
- **Repeat the review:** Summarize what changed in one or two lines and ask again whether anything else is needed.

Once the tester confirms the test cases are final, offer to generate the RTM (Phase 3).
