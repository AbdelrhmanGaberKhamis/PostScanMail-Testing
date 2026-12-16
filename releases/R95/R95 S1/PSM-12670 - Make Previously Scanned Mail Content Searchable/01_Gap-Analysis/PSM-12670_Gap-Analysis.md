# Gap Analysis: PSM-12670 – Make Previously Scanned Mail Content Searchable

| Item | Value |
|---|---|
| Sprint / Status | R95 S1 (12-10 → 12-31) / To Do; Story; parent PSM-12697 Foxit OCR |
| Readiness | **Ready with clarifications** (2026-12-13, after the tester's answers): start/stop rules answered; volume and batch timing still wait for technical validation |
| Developer | Not assigned yet (all sub-tasks To Do) |
| QA sub-tasks | PSM-12676 Writing, PSM-12677 Execution, PSM-12678 Bug Closing |

## Sources reviewed

| Source | Result |
|---|---|
| Story description + ACs | AC sections 1–5 and 7; pending technical validation (volume, capacity, Foxit failure mapping); eligibility limits and included/excluded account statuses at the bottom |
| Comments | Amr 12-10: "When we disable the processing, then enable it again, should the files we got during this period be processed?" — no answer |
| PO clarifications (user, 2026-12-13) | PO-2 a separate Historical switch · PO-4 two prompts: one account / all eligible historical content · PO-1 all languages |
| Knowledge base | Account statuses: Active, Suspended, Payment Issue, Closed, Inactive; Discard can optionally delete the digital copy |

## PO clarifications applied

- **PO-2 Historical switch:** this story is controlled by the Historical switch; the New scans & rescans switch must not stop it, and the reverse.
- **PO-4 Two prompts:** historical content can be processed on demand for one account or for all eligible content. The description says processing is automatic "without customer or Operator action", so the relation between automatic queueing and the prompts must be stated (Q-01).
- **PO-1 All languages:** historical content in any language is processed.

## Missing Acceptance Criteria

- **[High] How historical processing starts (PO-2 + PO-4):** *Suggested AC:* While the Historical switch is On, eligible historical PDFs are queued automatically; "Process account" and "Process all eligible" queue them on demand (or: only the prompts start it) — Q-01.
- **[High] Historical switch Off and On:** *Suggested AC:* Off stops queueing and retries of this lane; jobs already running finish [or are cancelled]; On resumes where it stopped and does not reprocess finished PDFs. Default state not defined — Q-02.
- **[High] What "historical" means:** scans completed before the OCR release, or any PDF not yet processed, including PDFs created while the New switch was Off (Amr's unanswered comment) — Q-03.
- **[High] Eligibility conflicts:** AC 1.3 includes **Shredded**; the description lists Discarded, Shipment Completed, Pickup Completed; PSM-12652 says Discard/Shred/Ship/Pickup "without saving content" and "Returning mail item to store" delete OCR data. *Suggested AC:* eligibility depends only on a retained digital copy, whatever the physical status; state the rule for items returned to the store or to the sender.
- **[Medium] Account status names:** the list uses "Grace period", which is not a KB status (Active, Suspended, Payment Issue, Closed, Inactive). Is it Payment Issue? Are Inactive accounts included? — Q-19.
- **[Medium] Failure types:** Soft, Hard and **System**; System is not defined in PSM-12643. Retry rule for System?
- **[Medium] Searchable text layer:** AC 3.1 requires it here, but the same AC is struck in PSM-12643 — Q-04.
- **[Medium] Priority is not measurable:** *Suggested AC:* while historical PDFs are queued, a new Open & Scan PDF is processed before any queued historical PDF (checked in the PSM-12901 log).
- **[Low] Eligibility limits:** 100 pages / 40 MB per mail item appear only as a note; make them an AC like in PSM-12643.

## Uncovered Scenarios

- **[Medium] Reopened account:** unprocessed PDFs queued at once or at the next run; what if the Historical switch is Off at that moment.
- **[Medium] Rescan while a historical job is queued:** the new lane wins, the historical job is dropped, no duplicate rows.
- **[Medium] Already processed by the new lane:** skipped by the historical lane.
- **[Medium] Account closed while historical jobs are queued:** jobs stop; closure with data deletion removes everything.
- **[Medium] HIPAA mailboxes:** processed like others (staff access rules apply to search only).
- **[Medium] Non-English and mixed-language history (PO-1).**
- **[Low] Old storage formats:** legacy images or TIFFs, missing files in storage → Hard failure logged, other PDFs continue.

## Potential Risks

- **[High] Shared beta:** turning the Historical switch On or running "all eligible" processes every beta account, can slow beta and change other testers' data. Start with the one-account prompt on a QA account, with the user's OK for each run.
- **[High] Unknown volume:** batches and timing are still pending technical validation, so there is no pass criterion for "finishes" or "no performance impact".
- **[Medium] Environment data differs:** beta, prestage and stage hold different volumes; check per environment.
- **[Medium] Verification needs the DB and the PSM-12901 log** (not built yet).

## Questions for PO/BA

- **Q-01 How historical processing starts (Blocking):**
  - Automatic while the Historical switch is On; the 2 prompts are extra manual runs (Recommended) / Only through the 2 prompts; the switch only allows or blocks them / Ask the PO
- **Q-02 Historical switch default (Blocking):**
  - Off (Recommended) / On / Ask the PO
- **Q-03 Items scanned while "New scans & rescans" is Off (Blocking):**
  - Yes, picked up later by the historical lane or the prompts (Recommended) / Yes, queued in the new lane when the switch is turned On / No, never unless rescanned / Ask the PO
- **Q-04 Searchable PDF (Blocking):** shared with PSM-12643 and PSM-12679.
- **Q-05 "All languages" scope (Blocking):** shared with PSM-12643 and PSM-12652.
- **Q-19 Account statuses (Non-blocking):**
  - "Grace period" = Payment Issue; Inactive accounts excluded (Recommended) / Inactive accounts included too / Ask the PO

## Answers (tester, 2026-12-13)

- **Q-01 Historical switch:** it is a stop control for the migration, not a trigger. Off: the mail item being extracted finishes (all its PDFs), then no further item starts. On again: nothing resumes by itself; the command must be run again, and it continues with the remaining historical items.
- **Q-01b What starts the migration:** it starts automatically once at release, and it can also be started from the two prompts (one account / all eligible).
- **Q-02:** the Historical switch is On by default.
- **Q-03:** PDFs scanned while "New scans & rescans" is Off become historical items and are processed by this lane or the prompts.
- **Q-04:** searchable PDFs (incl. AC 3.1 text layer) are implemented and tested in PSM-12679.
- **Q-05:** every language the OCR engine supports, incl. Arabic and mixed-language pages.
- **Q-19:** "Grace period" is the state of an annual subscription after its first failed payment; those accounts are included.

## PO answers (Amr Ibrahim, Jira comment 62999, 2026-12-15)

- **Shredded:** eligible only when a digital copy is kept; a shredded item without a saved copy has its OCR data deleted and is not processed.
- **Returned items:** Return to store deletes the OCR data, so a returned item is excluded from historical OCR.
- **System failure:** infrastructure errors (Foxit service unavailable, timeouts); retried up to the same 3-attempt limit as Soft failures. Hard failures are never retried.
- **Retry delay, 100-page / 40 MB definition:** technical — developers to confirm (still open).
- **Lane:** historical processing runs in a separate lane from new scans and rescans.
- **Manual historical check:** a button that counts eligible files and asks for confirmation before running, for all accounts or one account; Hard and System failures are skipped.

**Readiness (2026-12-15):** Ready for test design. Still open (assumed in test cases, marked "assumed"): retry delay, the exact 40 MB definition, and the measurable priority rule.

## Jira

- Decisions and open questions posted as Jira comment 62634 on 2026-12-13 (with the user's OK).
- PO answers received in comment 62999 on 2026-12-15.
