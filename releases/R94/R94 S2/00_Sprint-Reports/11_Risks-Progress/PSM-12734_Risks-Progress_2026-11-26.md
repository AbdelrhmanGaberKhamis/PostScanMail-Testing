# PSM-12734 – Risks & Progress (2026-11-26)

**Story:** PSM-12734 Mailbox — Display Mail Assigned After Store Subscription Closing or Deactivation and Restrict Operations (R94 S2, sprint ended 2026-11-25) · **Status:** In Progress — re-tested 2026-11-26 after the tester update (Move / Star / Download / Email PDF allowed on items before and after; everything else restricted)
**Online execution report:** https://claude.ai/artifact/LbTDXWK4XgVifdrEZWtU93 · Zephyr cycle PSM-R6

## Progress
| Metric | Value |
|---|---|
| Test cases | 80 |
| Executed | 100% |
| Pass | 54 |
| Fail | 8 (TC-22, TC-66, TC-67, TC-68, TC-69, TC-70, TC-73, TC-78) |
| Blocked | 14 (TC-13, TC-16, TC-23, TC-25, TC-29, TC-40, TC-41, TC-48, TC-49, TC-54, TC-55, TC-61, TC-62, TC-63) |
| Question (tester/PO decision) | 4 (TC-35, TC-36, TC-59, TC-71) |
| Not run | 0 (—) |
| Defects | D62 PSM-12808 (High, Approved) · D63 PSM-12809 (High, Approved) · D64 PSM-12813 (Low, Filed) · D65 not filed (Low, Draft) · D66 not filed (Medium, Withdrawn) · D67 PSM-12810 (High, Filed) · D68 PSM-12811 (Low, Cancelled) · D69 PSM-12814 (High, Filed) · D70 PSM-12815 (Low, Filed) · D71 PSM-12816 (Low, Filed) · D72 PSM-12817 (Low, Filed) · D73 PSM-12818 (Low, Filed) · D74 PSM-12819 (Medium, Filed) · D75 PSM-12820 (High, Filed) + known issue K1 |

## What works
- Covered items (assigned while the store subscription is closed / deactivated) appear in the inbox with the closed address pill; filter by address and the 1583 wizard behave as specified.
- New rule (2026-11-26): Move to folder, Star and Email as PDF work on items before and after the deactivation/closing (UI + API 200); Open & Scan, Rescan, Forward, Pickup, Discard, Shred, Return to Mailroom and AI summary show "Action Not Allowed" with the story reason on both, in the UI.
- Manager closing ONE subscription of a multi-address account (Close Account → tick one store → Deactivate subscription) keeps the account Active and applies the same rule (TC-79).
- Bulk dialogs count before and after items as restricted and process only eligible ones; bulk Move works on covered items.
- Reactivation (customer re-adds the address; Manager reopens a closed single-address account) returns the items to the normal rules; account closure creates no Discard for covered items.

## Risks
| # | Risk | Impact | Evidence | Mitigation |
|---|---|---|---|---|
| R1 | The server does not enforce the restriction: Pickup (PSM-12810) and Discard (PSM-12814) are accepted on covered items; Forward/ship crashes with 500 (PSM-12819) | High – mail can be picked up or destroyed; API clients get server errors | PSM-12810, PSM-12814, PSM-12819 (TC-67, TC-68, TC-78) | Add server-side checks for every restricted operation; re-run TC-67, 68, 78 |
| R2 | Wrong API errors: Open & Scan, Return, Consolidate, Shred return 400 "subscription is suspended" (PSM-12815–PSM-12818); with the store 1583 option on, every call returns 403 code 123 (K1) | Medium – misleading errors for mobile / API clients | PSM-12815–PSM-12818, K1 | Return 422 with the story message |
| R3 | Transfer shows the old "no active mailboxes" message (PSM-12813) | Low – wrong guidance to the customer | TC-22 | Use the subscription message |
| R4 | Not proven on beta: Download of a covered item with scanned content, Suspended accounts, packages / consolidation, international (IDV) address, sub-user recipient | Medium | TC-13, 23, 25, 49, 54, 55, 63 | Prepare data (scan an item before deactivating; package upload) |
| R5 | Old accounts cannot deactivate or close a store subscription (500 after ~100 s, PSM-12820); the Transfer API with a real target on a covered item could not be tested because of it | High – long-time customers blocked; Transfer server rule unverified | PSM-12820, TC-22, TC-67 | Fix PSM-12820, then re-run Transfer on account 123888 (item at Enterprise AL, target 99844) |
| R6 | Sprint R94 S2 ended 2026-11-25 with the story In Progress and 5 open bugs | Schedule | Jira | Move the story with its bugs to the next sprint or agree a fix window |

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
