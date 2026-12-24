# Gap Analysis: PSM-13010 – Monthly processing of historical mail content

**Summary:** The month order and account eligibility are clear. The story changes how historical processing starts compared with PSM-12670, which is already Ready for Testing, and does not say which story wins.
**Readiness:** Not ready (2026-12-24)

| Item | Value |
|---|---|
| Sprint / Status | R95 S2 (Updates & Rescoping), 2026-12-24 → 2027-01-13 / To Do |
| Developer | Not assigned (all sub-tasks To Do) |
| QA sub-tasks | PSM-13016 Writing, PSM-13017 Execution, PSM-13018 Bug Closing |
| Sources read | Story (no comments, attachments or links), PSM-12670 with its gap analysis and 61 test cases, PSM-13019, PSM-12901, PSM-13001, knowledge base |
| Not readable | PSM-12917 (Jira: does not exist or no permission); Feature Analysis Foxit OCR Web v3.9 |

## Missing Acceptance Criteria

- **[High] Relation to PSM-12670:** PSM-12670 starts automatically at release and has prompts for one account and for all accounts. This story starts each month manually. *Suggested AC:* The monthly run replaces the automatic start and the "all eligible" prompt of PSM-12670; the one-account prompt [stays / is removed]. — Q-01
- **[High] How a month is started and seen as done:** no screen, command or endpoint is named, and "the Tech leader has checked" is a manual step the system cannot verify. *Suggested AC:* The system rejects starting a month while the previous one still has queued or running PDFs, and shows queued, processed and failed counts for the month. — Q-02
- **[High] PDFs scanned while "New scans & rescans" is Off:** on 13-Dec these were decided to become historical. Here, content scanned after 1/1/2027 is excluded, so such PDFs would never be processed. *Suggested AC:* They are processed by [the by-month run / the new lane when the switch is On again]. — Q-03
- **[High] Page and size limit:** the 100-page / 40 MB limit is in PSM-12670 but not in this eligibility table. *Suggested AC:* A mail item with 100 pages or more, or 40 MB or more, is not processed. — Q-04
- **[Medium] Cut-off date:** "after 1/1/2027" leaves content scanned on 1 January, before or after deployment, undefined, and gives no time zone. December's end has the same problem. *Suggested AC:* The cut-off is the deployment time in UTC, and months are UTC calendar months. — Q-05
- **[Medium] Reopened accounts:** eligible PDFs "are queued" at reopening, but months run one at a time and are started by hand. *Suggested AC:* They are queued in lane 2 at reopening, whatever month is running. — Q-06
- **[Medium] System failures:** PSM-12670 counts them toward 3 attempts; PSM-13019 (still a Draft) pauses the queue and uses no attempt. *Suggested AC:* PSM-13019 wins. — Q-07
- **[Medium] Returned items:** excluded by the PO on 15-Dec, but not in the table. *Suggested AC:* Items returned to the store are not eligible.
- **[Low] Default of the historical switch:** On by decision of 13-Dec; PSM-12901 states a default only for the new-scans switch.

## Uncovered Scenarios

- **[Medium] Month with no eligible content:** can the Tech leader go straight to the next month?
- **[Medium] Item with PDFs from two months:** a scan in October and a rescan in December. Only the current version should be processed, in December.
- **[Medium] Changes while queued:** the item is rescanned, permanently deleted, returned, or the account is closed before its turn.
- **[Medium] Switch turned Off mid-month:** does the item being processed finish (13-Dec decision), and are PDFs already done kept and skipped on the re-run?
- **[Medium] Same month started twice,** or by two people at once: no duplicate records.
- **[Medium] Failed PDFs:** is a month "done" when some PDFs failed or are waiting for retry?
- **[Medium] Permissions:** an Operator, a customer or a non-developer Manager tries to start a month (UI and API).
- **[Low] HIPAA mailboxes:** processed like others; access rules apply only to viewing.

## Potential Risks

- **[High] Schedule:** the first run is dated 1/1/2027, 8 days after this review, with no developer assigned; the sprint ends on 13 January. Ask for the real deployment date.
- **[High] Known defects at scale:** D81/D82 (searchable PDF redraws the scan, Arabic wiped) and PSM-12832 / PSM-12833 are open. A run now would create faulty searchable PDFs for old mail, and processed PDFs are not processed again.
- **[High] PSM-12917 dependency:** a stopped month can only be re-run through a story we cannot open.
- **[Medium] PSM-12670 rework:** TC-01 to 06, 18, 19, 32, 34, 45 and 58 may change. Executing them before Q-01 is answered could waste a run.
- **[Medium] Shared beta:** a month run touches all beta accounts and needs the user's OK each time.
- **[Medium] Test data by month:** test items need scan dates in different months, which QA cannot set from the UI. A developer may have to backdate them.

## Questions for PO/BA

- **Q-01 (Blocking):** Does the monthly run replace the automatic start and the prompts of PSM-12670?
- **Q-02 (Blocking):** Where does the Tech leader start a month, and does the system block the next month until the current one is done?
- **Q-03 (Blocking):** What processes PDFs scanned after 1/1/2027 while the new-scans switch is Off?
- **Q-04 (Blocking):** Does the 100-page / 40 MB limit apply to the monthly run?
- **Q-05:** What exactly are the cut-off and the time zone?
- **Q-06:** When are the PDFs of a reopened account processed?
- **Q-07:** Which System failure rule applies, PSM-13019 or PSM-12670?
- **Q-08:** Can we get access to PSM-12917?

## Status (2026-12-24)

- **Q-01 answered (tester):** the monthly run replaces the automatic start and both prompts of PSM-12670. The PSM-12670 cases listed under Risks need to be updated or removed.
- **On hold:** the tester asked to leave the processing story for now. Q-02 to Q-08 are open; no test cases written.
