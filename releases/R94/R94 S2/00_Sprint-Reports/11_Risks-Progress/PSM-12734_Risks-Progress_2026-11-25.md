# PSM-12734 – Risks & Progress (2026-11-25)

**Story:** PSM-12734 Mailbox — Display Mail Assigned After Store Subscription Closing or Deactivation and Restrict Operations (R94 S2, sprint ends 2026-11-25) · **Status:** In Progress (development Done, code review To Do)
**Online execution report:** https://claude.ai/artifact/LbTDXWK4XgVifdrEZWtU93 · Zephyr cycle PSM-R6

## Progress
| Metric | Value |
|---|---|
| Test cases | 78 |
| Executed | 100% |
| Pass | 48 |
| Fail | 12 (TC-09, TC-22, TC-27, TC-28, TC-66, TC-67, TC-68, TC-69, TC-70, TC-73, TC-76, TC-78) |
| Blocked | 14 (TC-13, TC-16, TC-23, TC-29, TC-40, TC-41, TC-48, TC-49, TC-54, TC-55, TC-61, TC-62, TC-63, TC-77) |
| Question (tester/PO decision) | 4 (TC-35, TC-36, TC-59, TC-71) |
| Not run | 0 (—) |
| Defects (drafts, not filed) | D62 High · D63 High · D64 Low · D65 Low · D66 Medium · D67 High · D68 Low + known issue K1 |

## What works
- Covered items (assigned while the store subscription is closed / deactivated) appear in the inbox with the closed address pill; filter by address and the 1583 wizard behave as specified.
- In the Mailbox UI (customer and Manager remote login) Open & Scan, Rescan, Forward, Pickup, Discard, Shred, Return to Mailroom, Email PDF, Download, AI summary and Move To show "Action Not Allowed" with the story reason before any API call; bulk dialogs count and exclude covered items and process only eligible ones.
- Reactivation (customer re-adds the address; Manager reopens a closed single-address account) returns the items to the normal rules; account closure creates no Discard for covered items.

## Risks
| # | Risk | Impact | Evidence | Mitigation |
|---|---|---|---|---|
| R1 | Server does not enforce the restriction for every operation: Favorite (D62), Move to folder (D63), Pickup (D67) succeed via API / UI | High – covered items can be changed or picked up | D62, D63, D67 | Fix server-side checks for all item actions; re-run TC-27, 28, 67, 68, 78 |
| R2 | Every API operation on a covered item returns 403 code 123 "Consent form is required" (K1) – mobile apps / API-key clients get a misleading 1583 message and mixed API requests fail as a whole | High for mobile / API users | K1, TC-66, 69, 70 | Tester confirmed it will be fixed later; re-run API cases after the fix |
| R3 | Account closure keeps the earlier automatic Discard requests pending (D66) | Medium – retained items could still be discarded | TC-58 | Confirm the Q11 rule with the PO |
| R4 | Untested areas: Suspended accounts, packages / consolidation, international (IDV) address, sub-user recipient | Medium | TC-13, 23, 49, 54, 55, 63 | Dev/QA data on beta (suspend a multi-store account, package upload) |
| R5 | Sprint R94 S2 ends today; code review sub-task still To Do | Schedule | Jira | Move the story with open bugs to the next sprint or agree a fix window |

## Open questions (need tester / PO)
- **Q13 (TC-62):** Manager has no HIPAA control on the customer pages; is HIPAA a store-level setting only?
- **Q10 (TC-59):** Customer Close Account was not blocked by an in-progress Open & Scan (closed at once, 200). Is the "operations in progress" block part of today's behaviour?
- **Q-K1:** Known issue K1 (confirmed by the tester 2026-11-25, to be fixed later): every API operation on a covered item returns 403 code 123 "Consent form is required" instead of 422; a mixed API request is rejected as a whole. The UI is not affected (client-side dialog, eligible-only bulk).
- **Q1 (bulk wording):** Bulk dialogs use each operation's template: "N of the selected mail items will not be scanned / discarded / Queued for Consolidation due to the following reason:" instead of "cannot be processed for the following reason". Accept?
- **Q2 (Forward mixed):** Forward = consolidation; a covered item + an item at another address shows only "Mail items from different locations cannot be consolidated" (2 of 2), without the subscription reason. Accept?
- **Q3 (TC-34):** Multiple reasons are listed with one combined count, not a count per reason. Accept?
- **Q4 (TC-21):** The Mailbox has no "Return to Sender"; "Return to Mailroom" was used. Correct action?
- **Q5 (TC-29):** The Mailbox has no "Move to trash"; remove or reword TC-29?
- **Q6 (TC-30):** Cancel Request on the pre-deactivation item 859123 is refused with "The address associated with this item has been deactivated." — today's behaviour?
- **Q7 (TC-61):** The Anaheim operator cannot Remote Login: the customer row (mailbox 27199) is Closed and the icon is disabled ("Unavailable"). Retried through the Albuquerque operator.
- **Q8 (TC-71):** Stale-tab case outdated by PQ-1 (old items keep today's behaviour) — rewrite?
- **Q9 (TC-65):** The item list/detail payload has no subscription flag for covered items — expected?
