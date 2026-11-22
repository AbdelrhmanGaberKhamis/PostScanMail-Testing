# Phase 11: Risks & Progress

Goal: report where testing stands against its milestones, and surface the outstanding risks and blockers — going beyond listing bugs to **defining the underlying problems**, so the team and stakeholders can act on causes rather than symptoms.

Run it during a release or sprint (e.g. weekly, or before a go/no-go meeting), whenever the user asks for status, progress, risks or blockers.

## Step 1: Inputs

Ask in one message for what isn't already known:

- **Scope:** The release (fix version) and/or sprint, and the team. Reuse the team clause from Phase 10 if it was set up.
- **Milestones:** The testing milestones and their planned dates, e.g. test design complete, execution start, execution complete, regression complete, UAT sign-off, go-live. Take dates from the Jira version (start and release dates) and sprint dates where possible, and ask for the rest. Note which milestone is the execution milestone; it gets a completion forecast.
- **Test execution status:** A Zephyr execution export for the cycle (planned, passed, failed, blocked, not run, plus execution dates if available), or the Phase 4 execution reports. Without execution dates, the forecast uses the average rate since execution started.
- **Working days:** The team's weekend days, used for working-day forecasts. Ask once; Softxpert teams may use a different weekend from the default Saturday–Sunday.

## Step 2: Pull the data from Jira

Using the same search approach as Phase 10 (`searchJiraIssuesUsingJql`, `view: "evidence"`, paging to the end):

- **Stories in scope:** Each story's status. Map Jira statuses to test statuses: Not started, Ready for testing, In testing, Blocked, Tested, Done. Show the mapping to the user the first time, since workflows differ.
- **Bugs in scope:** All bugs in the release or sprint for the team, with severity, priority, component, labels, root cause, linked story, created date, and reopen count (`listJiraIssueChangelogs`, for open and recently reopened bugs).
- **Blockers:** Issues with a Blocked status or the Flagged/impediment field set, "is blocked by" links to unresolved issues, and Blocked test cases from execution. For each, record what it blocks and since when.
- **Recent comments:** On open high-severity bugs and blockers, read the latest comments with `listJiraIssueComments`. They often show the real problem (e.g. "waiting on the payment provider"), which status fields don't.

## Step 3: Define the problems

This is the core of the phase. Don't stop at counts. Group related bugs, blockers and progress signals into a small number of clearly stated problems.

1. **Look for clusters:**
   - **Same component or category:** Bugs in the same component and category (the Bug Hotspots sheet helps).
   - **Same story:** Bugs on the same story, especially reopened ones.
   - **Same failure:** The same error or symptom across tests.
   - **Shared blocker:** Several stories stuck behind one blocker.
   - **Repeated root causes:** e.g. several "Requirement gap" bugs from the same epic.
2. **Write a problem statement for each cluster.** Use the form *what is going wrong → where → since when → the effect on testing or users*. For example: "Discount calculation in Checkout breaks whenever order rules change: 6 defects across PROJ-210 and PROJ-214 since 12 Oct, 2 reopened after fixes; checkout testing is repeating and 2 stories can't close."
3. **Back every problem with evidence:** Issue keys, counts, dates and the comments you relied on. If the cause is a hypothesis, label it as one (e.g. "Likely cause: no unit tests on the discount service — to confirm with the dev lead").
4. **Separate risks from problems:**
   - **Problem:** Already happening.
   - **Risk:** Might happen. Execution forecast to miss its milestone, an untested area close to go-live, dependency on an environment that has failed before.
   - **Blocker:** Stops work now.
5. **Score each:**
   - **Likelihood:** 1–5 (for a problem that's already happening, use 5).
   - **Impact:** 1–5, judged against the release goal: 5 means the go-live or a core flow is at risk, 1 means cosmetic.
   - **Owner and action:** Give each an owner and a concrete action with a due date. Assign the owner by role (dev lead, DevOps, PO) unless the user names a person.

Aim for the 3–8 problems and risks that matter most. A list of 30 hides the important ones.

## Step 4: Build the report with the script

Write the data to `risk-progress-<scope>.json` and run:

```bash
python <skill-dir>/scripts/build_risk_progress_report.py risk-progress-<scope>.json Risks_Progress_<team>_<scope>.xlsx
```

Data format:

```json
{
  "scope": "Release 2.5 — Sprint 19", "team": "Payments Squad", "as_of": "2026-10-21",
  "release_date": "2026-10-29", "weekend": ["Fri", "Sat"],
  "milestones": [
    {"name": "Test design complete", "planned": "2026-10-08", "actual": "2026-10-09"},
    {"name": "Test execution complete", "planned": "2026-10-23"},
    {"name": "Go-live", "planned": "2026-10-29", "owner": "PO"}
  ],
  "execution_milestone": "Test execution complete",
  "execution": {"planned": 160, "passed": 68, "failed": 16, "blocked": 6, "start": "2026-10-12",
                "daily": [{"date": "2026-10-12", "executed": 14, "passed": 11, "failed": 3}]},
  "stories": [{"key": "PROJ-203", "summary": "Pay by wallet", "status": "In QA", "test_status": "Blocked",
               "note": "Sandbox down"}],
  "bugs": [{"key": "PROJ-512", "summary": "…", "status": "Open", "status_category": "In Progress",
            "severity": "Major", "priority": "High", "components": ["Checkout"], "category": "Functional",
            "root_cause": "Coding error", "linked_story": "PROJ-210", "created": "2026-10-13", "reopen_count": 1}],
  "blockers": [{"key": "PROJ-640", "type": "Environment", "description": "Payment sandbox returns 503",
                "blocking": ["PROJ-203"], "since": "2026-10-18", "impact": "High", "owner": "DevOps",
                "next_step": "Escalate to provider"}],
  "risks": [{"id": "P-01", "type": "Problem", "title": "Discount calculation unstable",
             "statement": "…", "evidence": "…", "issues": ["PROJ-512"], "likelihood": 5, "impact": 4,
             "owner": "Dev lead", "action": "…", "due": "2026-10-23"}]
}
```

The script calculates:
- **Execution rate and forecast:** The rate comes from the last five logged days, or the average since execution start. The forecast completion date counts working days only.
- **Milestone status:** Done, Green, Amber (due within 2 working days, or forecast to slip by up to 2 days) or Red (overdue, or forecast to slip by more than 2 days).
- **Risk scores:** Likelihood × impact. 15 and above is Red, 8 and above is Amber.
- **Overall status:**
  - **Red:** A Red milestone or risk, an open blocker-severity bug, or a high-impact blocker.
  - **Amber:** Anything at risk.
  - **Green:** Otherwise.

  The reasons are listed next to the status.

The workbook has these sheets:
- **Dashboard:** Overall status, progress KPIs and the milestone table.
- **Progress:** Stories by test status, the execution burn-up chart, and the story list.
- **Risks & Problems:** The scored register and a heat map.
- **Blockers:** Each blocker with its age in working days.
- **Bug Hotspots:** Bug clusters and root causes.
- **Open Bugs:** All open bugs.

## Step 5: Deliver

Send the workbook. In the reply, keep to what a stakeholder needs, in this order:

- **Status:** The overall status, with the one-line reason.
- **Progress vs milestones:** Executed and pass rate, the forecast against the execution milestone, and any milestone at risk.
- **Top problems:** Each problem statement in one or two lines, with its owner and action.
- **Blockers:** What is blocked, since when, and who needs to act.
- **Decisions needed:** e.g. de-scope a story, add testers, move a date, accept a known issue.

Offer to draft a status message for management (opening with "Hi," and keeping it concise). Also offer to post the summary as a comment on the release's Jira epic or Confluence page, only after the user confirms.

Keep the data file. The next report can compare against it to show which problems were resolved, which are new, and whether the forecast improved.
