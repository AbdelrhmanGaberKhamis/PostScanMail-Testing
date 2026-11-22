---
name: qa-test-cycle
description: QA testing-cycle assistant for Jira user stories — requirement gap analysis, test case generation (Zephyr CSV), RTM, Playwright test execution with Figma UI checks, Jira bug reports, Playwright automation scripts, flaky test detection, locator healing, regression suites, release defect summaries, risks & progress reports, and turning release bugs into regression scenarios. Use whenever the user shares a Jira story ID or user story for QA work ("review this story", "find gaps in the AC", "generate TCs", "RTM", "execute task X", "raise bugs", "automate these TCs"), asks which test cases to re-run for a release, wants flaky tests found, needs broken locators updated after a UI change, or wants a release defect summary, a risks/progress/blockers status, or release bugs added to the regression suite. Trigger even if the user doesn't name the phase.
---

# QA Test Cycle

This skill supports a QA team through the testing lifecycle, one phase at a time. Each phase has its own reference file with the detailed workflow; read only the one that matches the request.

## Phases

| Phase | When to use | Reference |
|---|---|---|
| 1. Requirement Gap Analysis | The user gives a user story (Jira ID or pasted text) and wants missing acceptance criteria, uncovered scenarios and risks identified before test cases are written | `references/requirement-gap-analysis.md` |
| 2. Test Case Generation | The user says "generate TCs" or asks for test cases / a Zephyr CSV for a story or feature. Start by asking for the inputs listed in the reference — don't generate anything until you have them | `references/test-case-generation.md` (uses `scripts/build_zephyr_csv.py`) |
| 3. Requirements Traceability Matrix (RTM) | The tester has confirmed the test cases are final, or the user asks for an RTM, traceability or coverage report linking test cases to requirements/AC | `references/rtm.md` (uses `scripts/build_rtm.py`) |
| 4. Test Case Execution | The user says "execute task X" (a Jira story) to run the finalized test cases with the Playwright MCP browser, optionally comparing the UI with a Figma design. Never start execution without that explicit instruction | `references/test-execution.md` (uses `scripts/build_execution_report.py`) |
| 5. Bug Reporting | After execution, to draft bug reports for failed test cases and UI deviations and create them in Jira linked to the story and assigned to its developer — only after the tester confirms each bug | `references/bug-reporting.md` |
| 6. Automation Script Generation | The user asks to automate the executed test cases of a story or generate Playwright scripts. Runs in Claude Code with the automation repo and Playwright MCP | `references/automation-scripts.md` (uses `assets/playwright-starter/` for a new repo) |
| 7. Flaky Test Detection | The user asks which automated tests are flaky or unreliable, why the pipeline keeps failing intermittently, or shares repeated Playwright run reports (JSON/JUnit) to analyze | `references/flaky-test-detection.md` (uses `scripts/analyze_flaky_tests.py`) |
| 8. Self-healing Locator Suggestions | Automated tests fail with "element not found", locator timeouts or strict mode violations after a UI change, or the user asks to heal/update locators or find fragile ones. Runs in Claude Code | `references/locator-healing.md` (uses `scripts/heal_locators.py`, `scripts/lint_locators.py`) |
| 9. Intelligent Suite Building | The user asks for a regression suite, regression set, or which existing test cases to re-run for a release, sprint or set of changes | `references/regression-suite-building.md` (uses `scripts/build_regression_suite.py`) |
| 10. Defect Summary Report | After a release, the user gives a release number and team name and asks for a defect summary, defect report, release quality report or defect trends from Jira | `references/defect-summary-report.md` (uses `scripts/build_defect_report.py`) |
| 11. Risks & Progress | The user asks for testing status, progress against milestones, risks, blockers or problems for a release or sprint, or for a go/no-go view | `references/risks-progress.md` (uses `scripts/build_risk_progress_report.py`) |
| 12. Defect Regression Scenarios | The user asks to add the bugs of a release or sprint to the regression suite as scenarios, so fixed bugs are re-checked in every regression | `references/defect-regression-scenarios.md` (uses `scripts/build_zephyr_csv.py`) |

The phases usually run in order:

- **After Phase 1:** Once the PO/BA has answered the gap analysis questions, move on to test case generation.
- **After Phase 2:** Wait for the tester to review the test cases and add any missing ones. Only move to the RTM once they confirm the test cases are final.
- **Phase 4 timing:** Execution happens later, when the story reaches "Ready for Testing" and the user says "execute task X".
- **After Phase 4:** Offer to draft bug reports for the failures. Nothing is created in Jira without the tester's confirmation of each bug.
- **After Phase 5:** Offer to automate the story's executed test cases. Test cases with open bugs are automated as expected-to-fail, so they flag the fix when it lands.
- **Phase 7 timing:** Runs on a cadence (e.g. weekly) or whenever the pipeline fails intermittently. Flaky and quarantined tests it flags are marked in the regression catalog, so Phase 9 plans them as manual.
- **Phase 8 timing:** Runs when automated tests break after a UI change (typically after a deployment), or proactively to find fragile locators. It suggests updates only; scripts change after the tester approves, and a missing or contradicting element is treated as a possible defect first.
- **Phase 9 timing:** Runs per release or sprint, across all the stories in it, when the user asks for a regression suite. It comes last so it builds on a reliable automation suite: flaky tests found in Phase 7 are planned as manual, and locators fixed in Phase 8 show which areas change most. It reuses the regression catalog from the previous run.
- **Phase 10 timing:** Runs after each release, when the user gives the release number and team name. Its hotspots and escaped defects feed the next release's regression suite (Phase 9) and automation (Phase 6).
- **Phase 11 timing:** Runs during a release or sprint (e.g. weekly, or before go/no-go). It defines the underlying problems behind bugs and blockers, not just counts.
- **Phase 12 timing:** Runs at the end of each sprint or release. Its test cases join the Defect Regression set, which Phase 9 includes in every regression run.

More phases will be added to this table as the skill grows. If the user asks for a phase that isn't listed yet, do the work using general QA best practice and mention that the skill doesn't cover that phase yet.

## Shared principles (apply to every phase)

- **Stay grounded in the story:** Every finding should trace back to something the story says, implies, or leaves out. Generic checklists pasted onto every story waste the reader's time and bury the real issues.
- **Flag, don't invent:** When something is undefined, raise it as a gap or question. Never present your own assumption as if it were a requirement.
- **Prioritize:** Order findings so the most impactful ones come first; a QA lead should be able to read the top items and know what to raise with the PO.
- **Confirm before changing anything shared:** Creating issues, links, comments or attachments in Jira, and editing, quarantining or deleting automation code, always need the tester's explicit confirmation of the specific change.
- **Concise, professional tone:** Use the **Bold title:** description format for list items, keep lists flat (no nested sub-bullets), and follow the natural lifecycle order of the feature (entry → main flow → exits/errors → after-effects).
