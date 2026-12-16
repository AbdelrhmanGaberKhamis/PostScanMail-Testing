# Gap Analysis: PSM-12688 – Protect Scanned Mail Content and OCR Data Privacy

| Item | Value |
|---|---|
| Sprint / Status | R95 S2 (future, no dates yet) / To Do; Story; parent PSM-12697 Foxit OCR |
| Readiness | **Ready with clarifications** (2026-12-13, after the tester's answers): HIPAA answered; the encryption decision (Q-15) and the verification method (Q-16) are open |
| Developer | Not assigned yet (all sub-tasks To Do) |
| QA sub-tasks | PSM-12694 Writing, PSM-12695 Execution, PSM-12696 Bug Closing |

## Sources reviewed

| Source | Result |
|---|---|
| Story description + ACs | 7 AC sections + "Technical Validation Required" list; reference to FEATURE-Q-074 (not linked) |
| Comments | None |
| Evidence from PSM-12833 (R94 run) | OCR text read in plain form from `item_content_ocr_page` on beta (e.g. `Facture numero QA-OCR-FR-2026 …`) |
| Related stories | PSM-12652 AC 7 and PSM-12679 AC 7.7 (different HIPAA wording) |
| Knowledge base | HIPAA = per-mailbox yearly subscription; remote login with closed-account access in specific cases; Discard can optionally delete the digital copy |

## PO clarifications applied

- None of the 13-Dec clarifications changes this story directly.

## Missing Acceptance Criteria

- **[High] HIPAA scope:** AC 4.1/4.2 say staff "cannot search or see HIPAA-protected mail". Read literally this hides whole mail items from staff, which contradicts AC 4.5 (no change to unrelated Manager/Operator functions) and PSM-12652 (OCR text only). *Suggested AC:* same rule as PSM-12652 — only OCR search, excerpts, match-page opening and searchable download are blocked in staff sessions — Q-06.
- **[High] Encryption has no testable rule:** no algorithm, key handling or list of stores (DB columns, search index, searchable PDF files, temporary files). On beta the OCR text is readable through a normal DB query (PSM-12833). Is that a defect against AC 1.1? — Q-15.
- **[High] How the non-UI ACs are verified:** "Foxit SDK does not transmit content", "not in logs, monitoring or error reports", "temporary files removed" cannot be seen from the UI or API — Q-16.
- **[Medium] FEATURE-Q-074:** referenced for data deletion at account closure but not linked or defined.
- **[Medium] "Removing a customer's access to a PDF":** which actions — user removed from the account, address permission removed, item transferred, account closed? *Suggested AC:* list them and the expected result for each.
- **[Medium] Deletion timing:** when the PDF is deleted, is the OCR data removed at once or by a later job (and within what time)?
- **[Medium] Existing plain-text data:** OCR data created on beta before encryption ships needs migration. *Suggested AC:* existing OCR rows are encrypted when the story is released.

## Uncovered Scenarios

- **[Medium] Cross-account tampering (API):** search with another customer's mailbox, Mail ID, PDF ID or page number; reuse of a searchable-PDF link after logout or expiry.
- **[Medium] Session timeout** during search or download → 401 and redirect to login.
- **[Medium] Closed-account remote login:** OCR search stays excluded.
- **[Medium] Customer with one HIPAA mailbox and one normal mailbox:** a staff session sees OCR results only for the normal one.
- **[Medium] Undo after deletion:** Operator undoes a Discard that deleted the digital copy — is the copy (and OCR) restored?
- **[Low] Error bodies:** API errors contain no OCR text (check the response and `errors[].uuid`).

## Potential Risks

- **[High] Black-box limits:** most ACs are infrastructure-level. Without developer evidence QA can only check UI, API and read-only DB; sign-off ownership is unclear.
- **[High] Sprint order:** this story is in R95 S2, but the features it protects ship in R95 S1. S1 features will run on beta without these controls, and their security checks move to S2.
- **[Medium] Encryption vs search:** encrypted or hashed text and partial/prefix search pull in different directions (see PSM-12652).

## Questions for PO/BA

- **Q-06 HIPAA staff access (Blocking):** What do staff sessions lose for HIPAA mailboxes?
  - Only OCR search, excerpts, match-page opening and searchable download, for every staff role; Sender/Mail ID search and viewing unchanged (Recommended) / The whole HIPAA mail is hidden from staff / Only non-admin Managers are restricted / Ask the PO
- **Q-15 OCR text readable in the DB (Non-blocking):**
  - Defect: OCR text must be encrypted in the DB; report it when PSM-12688 is tested (Recommended) / Storage-level encryption is enough / Ask the PO / developers
- **Q-16 Verifying the non-UI security ACs (Non-blocking):**
  - Developers attach evidence (config, network rules, log samples); QA tests UI, API and read-only DB (Recommended) / QA gets log and monitoring access / Ask the PO

## Answers (tester, 2026-12-13)

- **Q-06:** for HIPAA mailboxes only non-admin Managers lose the OCR features; admin Managers keep them; Operators in remote login see OCR content only for mail items of the store they own and logged in from. AC 4.1–4.2 ("cannot search or see HIPAA-protected mail") must be rewritten.
- **Q-15:** OCR text should be encrypted; how is still being discussed — the tester will share the decision.
- **Q-16:** open — ask the PO and Mostafa Ahmed (developer).

## Jira

- Decisions and open questions posted as Jira comment 62636 on 2026-12-13 (with the user's OK).
