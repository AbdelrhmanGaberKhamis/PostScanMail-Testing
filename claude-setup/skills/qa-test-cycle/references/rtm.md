# Phase 3: Requirements Traceability Matrix (RTM)

Goal: link every test case to the requirement or acceptance criterion it verifies, giving auditable confirmation that no coverage gaps exist — or showing exactly where they do.

Run this phase only after the tester has confirmed the test cases from Phase 2 are final.

## Step 1: Gather the sources

- **Requirements:** The numbered requirement list from Phase 2 (AC-xx from the story, AC-Gxx accepted from the gap analysis, REQ-xx implied requirements). If Phase 2 happened in another conversation, ask for the story (Jira ID or text) and the final test case CSV or JSON, then rebuild the requirement list using the same numbering rules.
- **Test cases:** The final test case JSON from Phase 2, including any additions from tester review.
- **Zephyr keys (optional):** If the tester has already imported the test cases, ask whether they want the Zephyr keys (e.g. PROJ-T123) in the RTM instead of TC-01 references. If yes, ask for a Zephyr export or the key list and match by title.
- **Open gaps:** Gap-analysis items still unanswered by the PO/BA. These aren't requirements yet, but they belong in the RTM as known exclusions so the audit trail is complete.

## Step 2: Check the mapping before building

Review the links rather than copying them blindly — the RTM is only as trustworthy as the mapping:

- **Every requirement has at least one test case:** Any requirement with none is a coverage gap.
- **Every test case covers at least one requirement:** A test case covering nothing is an orphan — either it maps to a requirement that wasn't listed, or it's out of scope.
- **Coverage depth matches the requirement:** A requirement involving input, validation, permissions or business rules usually needs negative or boundary cases too, not only a positive one. If only the happy path is tested, mark it Partial and say what's missing.
- **Links are real:** The test case's steps and expected results actually verify the requirement, not just mention the same screen.

If gaps or orphans show up, tell the tester before building and ask whether to add test cases (go back to Phase 2 Step 6) or record them as gaps in the RTM.

## Step 3: Build the workbook with the script

Write the RTM data to a JSON file in the scratchpad directory and run:

```bash
python <skill-dir>/scripts/build_rtm.py <rtm.json> <output.xlsx>
```

JSON format:

```json
{
  "story_id": "PROJ-123",
  "story_title": "User login",
  "module": "Login",
  "prepared_by": "",
  "requirements": [
    {"id": "AC-01", "text": "User can log in with valid email and password", "source": "Story AC", "priority": "High"},
    {"id": "AC-02", "text": "Error message shown for wrong password", "source": "Story AC", "priority": "High",
     "status": "Partial", "note": "No boundary case for password length"}
  ],
  "test_cases": [
    {"id": "TC-01", "key": "", "title": "Verify login succeeds with valid credentials", "type": "Functional", "labels": "Functional, Positive", "priority": "High", "covers": ["AC-01"]}
  ],
  "open_gaps": [
    {"id": "GAP-01", "text": "Account lockout after failed attempts not defined", "priority": "High"}
  ]
}
```

- **source:** One of Story AC, Gap Analysis, Implied.
- **status (optional):** Set "Partial" with a `note` when your Step 2 review found shallow coverage. Leave it out otherwise; the script works out Covered / Not Covered from the links.
- **key (optional):** The Zephyr key; shown instead of the TC id when present.
- **execution (optional, per test case):** The test case's result from Phase 4 (Passed, Failed, Blocked, Manual, Not Executed). The script rolls these up into each requirement's Execution Status: Failed if any linked test failed, Blocked if any is blocked, Passed only when all linked tests passed, In Progress otherwise, and Not Run before execution.
- **prepared_by:** Fill in only if the user gave a name.

The workbook has four sheets:

- **Summary:** Story details, requirement counts by status, coverage percentage, test case counts by type, and the number of orphan test cases and open gaps.
- **RTM:** One row per requirement — ID, requirement, source, priority, linked test cases, test types, count, coverage status, notes, and an Execution Status column set to "Not Run" for the execution phase to fill later.
- **TC to Requirement:** The reverse view — each test case and the requirements it covers, with orphans flagged.
- **Gaps:** Not Covered and Partial requirements, orphan test cases and open gap-analysis items in one list.

If the script reports an error (unknown requirement ID in `covers`, duplicate IDs), fix the JSON and rerun.

## Step 4: Deliver

Send the workbook. In the reply, give only:

- **Coverage:** The coverage percentage and counts (e.g. "14 of 15 requirements covered, 1 partial").
- **Gaps:** Each Not Covered or Partial requirement in one line, plus orphan test cases and open gaps if any.
- **Verdict:** Either "Full coverage confirmed" or what needs to be done to reach it.

End with one line offering the next step: adding test cases to close the gaps, or posting the RTM summary as a Jira comment (only after the user confirms).
