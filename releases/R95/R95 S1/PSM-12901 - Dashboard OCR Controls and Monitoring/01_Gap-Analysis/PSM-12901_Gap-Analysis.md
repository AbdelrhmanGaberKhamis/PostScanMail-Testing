# Gap Analysis: PSM-12901 – Dashboard OCR Controls and Monitoring

| Item | Value |
|---|---|
| Sprint / Status | R95 S1 (12-10 → 12-31) / To Do; Story; parent PSM-12697 Foxit OCR |
| Readiness | **Not ready** (2026-12-13, after the tester's answers): dashboard and switch rules answered; counters/failed-list ACs (Q-13) and the prompt scope (Q-12) wait for the PO |
| Developer | Not assigned yet (PSM-12903 Technical Document Done; Development To Do) |
| QA sub-tasks | PSM-12908 Writing, PSM-12909 Execution, PSM-12910 Bug Closing |

## Sources reviewed

| Source | Result |
|---|---|
| Story description + ACs | 3 short AC sections (access, switches, logs); description lists the failed-file fields |
| Comments | Amr 12-10: proposal for a "Manual historical check" (run for all accounts or one account, count + confirmation first, skip hard and system failures) → answered by PO-4 |
| Sprint goal (R95 S1) | "On/off switches for new and historical processing, three counters with a date filter, a list of failed files with the reason Foxit gave, and a log of every processing event and retry"; "stores can control and monitor OCR processing" |
| PO clarifications (user, 2026-12-13) | PO-2 two switches · PO-4 two prompts: one customer account / all eligible historical content |
| Knowledge base / memory | Developer dashboard = internal tool to run commands (e.g. Renew Storage); commands there need the user's OK before each run |

## PO clarifications applied

- **PO-2 Two switches:** "New scans & rescans" (On by default, AC 2.1) and "Historical items" (default not stated).
- **PO-4 Two prompts:** "Process one customer account" and "Process all eligible historical content", as in Amr's comment.

## Missing Acceptance Criteria

- **[High] Which dashboard, and who uses it:** the user story says "As a PostScan Mail customer", the switches apply to all stores and accounts, and the sprint goal says "stores can control". AC 1 is titled "Access and Permissions" but has no rule. *Suggested AC:* only <role> can open the OCR page and change the switches; others get 401/403 and are redirected; each change is recorded (who, when, old → new) — Q-11.
- **[High] Historical switch (PO-2):** *Suggested AC:* "Historical items" defaults to [Off]; the two switches are independent; Off stops queueing and retries of its lane; running jobs [finish / are cancelled]; the state survives restarts and deployments — Q-02, Q-03.
- **[High] The two prompts (PO-4):** *Suggested AC:* "Process account" asks for an account number, checks it (exists, not closed, eligible files > 0) and shows how many files will be processed before the user confirms; "Process all eligible" shows the total and asks for confirmation; Cancel changes nothing; already-indexed files and Hard/System failures are skipped (Q-12); a second run while one is running is blocked; behaviour when the Historical switch is Off is defined (Q-01).
- **[High] Counters, date filter and failed-file list:** promised in the sprint goal, missing from the ACs. Description fields for the failed list: Mail ID, account number, Foxit failure reason, failure type (Soft / Hard / System) — Q-13.
- **[Medium] Log details:** AC 3.2 lists the fields (Mail ID, account, store, time, result, failure type, Foxit error, pages, size). Define the time zone (UTC), sort (newest first), paging, filters (date, result, lane), how long entries are kept, and a lane column (new / historical) plus attempt number.
- **[Medium] No document content in the log:** the Foxit error text must not contain document text (PSM-12688 AC 6.2).

## Uncovered Scenarios

- **[Medium] Switch Off during retries;** switch On after a long Off period (backlog).
- **[Medium] Both switches Off:** searchable downloads (PSM-12679 AC 2.3) and search on indexed content keep working.
- **[Medium] Date filter edges:** UTC day start/end, empty range, future dates, "from" after "to".
- **[Medium] Invalid account in the prompt:** unknown account, closed account, account with 0 eligible files, letters, negative numbers, spaces.
- **[Low] Two admins change a switch at the same time;** a refresh shows the saved state.
- **[Low] Responsiveness:** only if the dashboard is in scope for small screens.

## Potential Risks

- **[High] Global switches on a shared beta:** any switch change or "all eligible" run affects all testers and all beta accounts. Each run needs the user's OK (same rule as developer-dashboard commands).
- **[High] Thin story, heavy dependency:** PSM-12643 and PSM-12670 "disabled" ACs cannot be tested until these switches exist.
- **[Medium] Log volume:** logging every event and retry of a full historical run can make the page slow without paging and filters.

## Questions for PO/BA

- **Q-11 Which dashboard, and who uses it (Blocking):**
  - Developer Dashboard (internal), developers / Super Admin only (Recommended) / Manager app with a new admin permission / Operator app, per store / Ask the PO
- **Q-12 What the prompts process (Blocking, PO-4):**
  - Never-processed eligible files + soft failures that used all 3 attempts; Hard/System failures and indexed files excluded (Recommended) / Every file not successfully indexed, incl. Hard/System failures / Ask the PO
- **Q-13 Counters, date filter, failed list (Blocking):**
  - PO adds ACs: Processed / Failed / Pending counters, UTC date range, failed list with Mail ID, account, Foxit reason, failure type (Recommended) / Counters are Succeeded / Soft failed / Hard failed / Ask the PO
- **Q-01 How historical processing starts (Blocking):** shared with PSM-12670.
  - Automatic while the Historical switch is On; the 2 prompts are extra manual runs (Recommended) / Only through the 2 prompts; the switch only allows or blocks them / Ask the PO
- **Q-02 Historical switch default (Blocking):**
  - Off (Recommended) / On / Ask the PO
- **Q-03 Items scanned while "New scans & rescans" is Off (Blocking):** shared with PSM-12643 and PSM-12670.

## Answers (tester, 2026-12-13)

- **Q-11:** the Developer Dashboard (internal); developers / Super Admin only.
- **Q-01 Historical switch:** a stop control for the migration, not a trigger. Off: the mail item being extracted finishes, then no further item starts. On again: nothing resumes by itself; the command must be run again and continues with the remaining items.
- **Q-01b:** the migration starts automatically once at release and can also be started from the two prompts.
- **Q-02:** both switches are On by default.
- **Q-03:** PDFs scanned while "New scans & rescans" is Off become historical items.
- **Q-12:** open — ask the PO which files a prompt run includes.
- **Q-13:** the PO adds ACs: Processed / Failed / Pending counters, a UTC date range, and a failed list with Mail ID, account number, Foxit reason and failure type.

## Jira

- Decisions and open questions posted as Jira comment 62637 on 2026-12-13 (with the user's OK).
