# Gap Analysis: PSM-12437 – Operator - View Mail Items Assigned After Account Closure

| Item | Value |
|---|---|
| Sprint / Status | R94 S1 / Ready for Testing |
| Readiness | **Ready for test design**: all questions answered (tester answers + PO comment 59802 + developer comment 59776, section 6) |
| Developer | Nada Rabea (PSM-12438 Technical Document, PSM-12439 Development, PSM-12440 Code Refine); code review mostafa ahmed (PSM-12441) |
| Related story | PSM-12419 "Operator - Assign Mail Items to Closed Accounts" (same sprint) creates the items this column counts. It is **not linked** in Jira |

## Sources reviewed

| Source | Result |
|---|---|
| Story description + ACs | Read (ACs are in the description; 16 ACs in 3 groups) |
| Comments | None (0) |
| Attachments | None |
| Linked issues / remote links | None. Sub-tasks PSM-12438…12445 and [Testing] PSM-12613…12616 |
| Technical Document (PSM-12438) | Read: `sort_by = 183` (`BY_NEW_ITEMS_AFTER_CLOSING`); `new_items_after_closing_count` beside `items_count`; same filters as the total (this service site, assign/scan/rescan completed, not trashed, not deleted); counts `item.assigned_at > account_instore_subscription.deactivated_at` of the latest subscription for this store (**not** `account.closed_at`); nulls don't count; secondary sort `account.activation_date` desc; header renamed from "Assign after closing" to "New Items After Closing" (desktop + mobile); sort is not stored; `recycleAccountsItems` unchanged (operator's store only) |
| Figma 1965-1010 (file `oyfuaFqDlZ72OASHFyjsXu`) | Read: Reports → Closed Accounts, search "Mailbox or Name", "Discard Selected (0)", columns Mailbox / Area ID / Customer / Business Name / Closing Date ▼ / **Total mail items** / **Assign after closing** / per-row Discard. Counts > 0 are blue links, 0 is grey |
| PSM-12419 gap analysis (answers 2026-11-02) | Q1: an item assigned to a Closed account is a normal mailbox item, with no recycle request. Q2: the report and Discard already exist. Q7: eligible only when the account **and** this store's mailbox are closed. Bug D39 (live label already "New Items After Closing") was withdrawn as belonging to this story |
| Knowledge base | `knowledge-base/01_PSM_System_Overview.md`: C.4 Operator (line 281, 372: Reports → closed accounts, reopen customer), D.7 (489: recycle items of closed accounts), D.16 (550–556: closure, store-subscription closure, reopen), E.1 step 9 (592: closed accounts' remaining items are recycled), K (783: closure guards), I.1 (808: daily deletion of closed accounts' images). All **Confirmed** |
| Live app | Not opened for this phase (PSM-12419 execution showed the live header is already "New Items After Closing") |

## 1) Acceptance criteria summary

| ID | Area | Acceptance criterion |
|---|---|---|
| AC-01 | New items | A "New Items After Closing" column is displayed in the Closed Accounts report |
| AC-02 | New items | The column shows the number of mail items assigned after the account closing date |
| AC-03 | New items | The new-items count is shown separately from the existing Mail Items count |
| AC-04 | New items | Mail Items still shows the total mail items of the account |
| AC-05 | New items | The count updates when more items are assigned after closure |
| AC-06 | New items | The count is 0 when nothing was assigned after closure |
| AC-07 | New items | The operator can identify the items behind the count and use the existing Discard action |
| AC-08 | Sorting | The column supports ascending and descending sorting |
| AC-09 | Sorting | Ascending = lowest → highest |
| AC-10 | Sorting | Descending = highest → lowest |
| AC-11 | Sorting | The report's default sort is unchanged when the page opens |
| AC-12 | Sorting | The default sort is kept when leaving and returning, "according to current behavior" |
| AC-13 | Sorting | Sorting the new column doesn't affect the other columns' sorting |
| AC-14 | Existing | The report layout and functions are unchanged apart from the new column |
| AC-15 | Existing | Search, pagination, selection and Discard work as today |
| AC-16 | Existing | Discard works only for the applicable store |

## 2) Gaps, ambiguities and missing negative paths

| # | Priority | Type | Finding | Evidence | Suggested AC |
|---|---|---|---|---|---|
| G-01 | High | Missing AC | AC-07 says the operator can "identify the mail items" behind the count, but no mechanism is defined. Figma shows counts > 0 as blue links, while the story and tech doc define only a number. It is not stated what clicking the count does (item list, Search Mail filtered by account and date, remote login into the mailbox, or nothing). | AC-07; Figma 1965-1010 (link styling); tech doc (count only) | When the operator clicks a count > 0, then <a list of exactly those items opens with mailbox, recipient, assigned date>; a 0 count is not clickable |
| G-02 | High | Missing AC | Discard semantics versus the new items. Per the tech doc, Discard calls the unchanged `recycleAccountsItems`, which recycles **all** remaining items of the account at the operator's store, not only the new ones. AC-07 implies the operator acts on the new items. Undefined: whether only new items can be discarded, the Total and New counts after Discard (are pending-recycle items still counted?), and whether the "cannot be undone" confirmation applies. | AC-07, AC-15; tech doc; Figma 1965-1509 dialog (from PSM-12419); KB E.1 step 9 | When the operator discards an account's items, then <all / only new> items get a Recycle request, and after completion Total = <n> and New Items After Closing = 0 |
| G-03 | High | Contradiction | Which closing date? The story says "account closing date". The tech doc counts from the latest store subscription's `deactivated_at` (the report's Closing Date) and says not to use `account.closed_at`. The two can differ: the store mailbox closed before the account, multi-store accounts, an account reopened and closed again. | AC-02; tech doc; KB D.16 (store-subscription closure, reopen); PSM-12419 Q7 | The count uses the Closing Date shown in the same row (the latest closure of this store's mailbox); items assigned before that time are not counted |
| G-04 | Medium | Missing AC | Which items count is not in the story. The tech doc says assign/scan/rescan completed, not trashed, not deleted, this store only. Undefined in the ACs: items already recycled/discarded after closure, items with a pending Recycle, items transferred to another account, items assigned exactly at the closing second (strictly after), and legacy items with no `assigned_at`. | AC-02; tech doc filters | List the item states included; an item assigned at the exact closing timestamp is <not> counted |
| G-05 | Medium | Ambiguity | The New vs Total relationship. "Displayed separately" (AC-03) could mean the two are disjoint or that New is a subset of Total. The tech doc and Figma (8/4, 4/2) imply a subset: New ≤ Total. | AC-03, AC-04; Figma values | Total mail items includes the new items, so New Items After Closing ≤ Total mail items |
| G-06 | Medium | Uncovered | Reopen and re-close: items assigned while the account was reopened, then closed again; whether the account leaves the report while reopened; whether the count resets on each closure. | KB D.16 (reopen); tech doc ("latest subscription") | After a reopen and a new closure, only items assigned after the latest Closing Date are counted |
| G-07 | Medium | Ambiguity | AC-05 "is updated": on page reload only, or live (real-time events exist in PSM)? After Discard, does the row refresh without a reload? | AC-05; KB D.15 (real-time updates) | The count reflects new assignments <after a page reload / live> |
| G-08 | Medium | Testability | Sorting details are missing: tie-break (the tech doc uses activation date desc, which isn't visible in the grid), server-side sort across all pages, sort combined with a search, page reset to 1, sort indicator. AC-12 "according to current behavior" isn't testable as written. The tech doc says the sort isn't stored, so it resets to Closing Date desc. | AC-08–AC-13; tech doc | Sorting applies to the whole result set (all pages, with the search applied), returns to page 1, and resets to Closing Date ▼ when the report is reopened |
| G-09 | Medium | Missing negative | Server-side enforcement is undefined: the count must include only this store's items for multi-store accounts; an operator of another store must not see the account or its count; `sort_by=183` from other clients; invalid `sort_by` → validation error; no/expired token → 401 with a redirect to login; a Mailbox-user token → 403. | AC-16; tech doc (`GetAccountsRequest` validates `sort_by`); KB K (operators see only their store) | The API rejects invalid `sort_by` with 422, unauthenticated calls with 401 and other roles with 403, and never counts other stores' items |
| G-10 | Medium | Ambiguity | "Applicable store" (AC-16) is not defined: operators with access to several stores (store switcher), and an account closed at two stores (Discard from store A must not recycle store B's items). | AC-16; tech doc (`recycleAccountsItems` is operator's store only) | Discard recycles only the items of the store selected in the Operator app |
| G-11 | Low | Contradiction | Labels: Figma says "Assign after closing" and "Total mail items"; the story says "New Items After Closing" and "Mail Items"; the tech doc renames to "New Items After Closing" and keeps "Total mail items". The Figma frame is outdated. | Figma 1965-1010; AC-01, AC-03; tech doc; PSM-12419 D39 | Headers are "New Items After Closing" and "Total mail items"; Figma is updated |
| G-12 | Low | Uncovered | Visual rules: 0 in grey and not a link (Figma), large counts (3+ digits), header wrap (the tech doc widens the column only if it wraps), mobile/responsive header (the tech doc mentions a mobile header). | Figma; tech doc | — |
| G-13 | Low | Uncovered | The "?" help icon next to the title: should its text explain the new column? | Figma | — |
| G-14 | Low | Uncovered | An account with Total = 0, and Discard Selected with a mix of accounts with and without new items: are the button states and the selected counter unchanged? | AC-15; Figma "Discard Selected (0)" | — |

## 3) Potential risks

| # | Priority | Risk | Mitigation |
|---|---|---|---|
| R-01 | High | Wrong count from date mismatch: the store subscription's `deactivated_at` vs `account.closed_at`, and UTC vs the store time zone in the displayed Closing Date, can make boundary items count wrongly. | Seed items just before and just after the closing time; compare UI, API and DB (read-only) |
| R-02 | Medium | `AccountRepository::getAccounts` and `ACCOUNT_SORT_BY_ARRAY` are shared with other account lists (Operator Customers list, possibly Manager). The added count subquery and new sort can regress them or slow them down. | Regression-check the Customers list sorting and search; check the report's response time on a store with many closed accounts |
| R-03 | Medium | Discard recycles all remaining items while the operator may intend to act on the new ones only, so old items could be recycled unintentionally. | Clarify G-02; test Discard on an account with old and new items |
| R-04 | Low | The story depends on PSM-12419 (assigning to Closed accounts), which isn't linked. Its bugs/fixes change this story's test data. | Link PSM-12419 ↔ PSM-12437 in Jira (after approval); prepare data through the PSM-12419 flow |

## 4) Affected areas

| Area | App | Impact | Regression focus |
|---|---|---|---|
| Reports → Closed Accounts grid (desktop + mobile) | Operator | New column, renamed header, links | Layout, column widths, other columns, help icon |
| Closed Accounts sorting | Operator | New sort 183 | Default Closing Date ▼, every other column's sort, sort + search + pagination |
| Search / pagination / selection | Operator | Unchanged | Search by mailbox or name, page size, select all, Discard Selected (n) |
| Discard / Discard Selected (`recycleAccountsItems`) | Operator + API | Counts after Discard | Store scoping, confirmation dialog, Recycle requests in the queue |
| Accounts list API (`GetAccountsRequest`, `AccountRepository::getAccounts`) | API | `new_items_after_closing_count`, `sort_by=183` | Other callers (Operator Customers list, Manager lists), 401/403/422 |
| Assign Mail to Closed accounts (PSM-12419) | Operator | Source of new items (`assigned_at`) | Upload By Customer, Pending/Flagged/Returned assignment |
| Account closure / store subscription closure | Mailbox, Operator, Manager | Sets the Closing Date (`deactivated_at`) | Close account, close a single store subscription |
| Reopen customer | Operator / Manager | Account leaves the report; count after re-close | Reopen then close again |
| Recycle operation queue | Operator | Items discarded from the report | Request created, completion, undo |
| Daily jobs (delete images of closed accounts, 21:00/22:00) | API | Images of new items | Out of scope per PSM-12419 Q12; note only |

## 5) Questions for the PO

| # | Question | Type | Closes |
|---|---|---|---|
| Q1 | How does the operator "identify the mail items" behind the New Items After Closing count (AC-07)? In Figma the count is a link: what should clicking it open (a list of those items, Search Mail filtered, nothing)? | **Blocking** | G-01 |
| Q2 | When the operator presses Discard on a row, are all remaining items recycled (current `recycleAccountsItems`) or only the new ones? What should Total mail items and New Items After Closing show afterwards, and are items with a pending Recycle still counted? | **Blocking** | G-02, R-03 |
| Q3 | Should the count start from the Closing Date shown in the row (the latest closure of this store's mailbox, as in the tech doc) or from the account's closed date? For a reopened and re-closed account, is only the latest closure used? | **Blocking** | G-03, G-06, R-01 |
| Q4 | Which items count: are recycled/discarded, pending-recycle and transferred items included? Is an item assigned exactly at the closing time counted? | Non-blocking | G-04 |
| Q5 | Is New Items After Closing always a subset of Total mail items (New ≤ Total)? | Non-blocking | G-05 |
| Q6 | Should the count update live, or only after a page reload (including after Discard)? | Non-blocking | G-07 |
| Q7 | Sorting: please confirm that sorting covers all pages with the search applied, returns to page 1, ties are ordered by <rule>, and the sort resets to Closing Date ▼ when the report is reopened. | Non-blocking | G-08 |
| Q8 | What does "applicable store" mean for an operator with several stores, and for an account closed at two stores? | Non-blocking | G-09, G-10 |
| Q9 | Please confirm the final labels "New Items After Closing" and "Total mail items" (Figma still says "Assign after closing"), and that 0 is grey and not a link. | Non-blocking | G-11, G-12 |

## 6) Answers (tester, 2026-11-04)

| # | Answer | Effect on test design |
|---|---|---|
| Q1 | Open. Figma shows the count as clickable, but the story doesn't mention it. Asked the PO in Jira comment 59767 (point 1) | Design the click behavior only after the PO answers; for now check the count value and that 0 is grey |
| Q2 | Discard recycles **all** remaining items of the account at this store; Total mail items and New Items After Closing both become 0 | Positive: Discard on an account with old + new items → both counts 0. Check the Recycle requests are created |
| Q3 | The count starts from the **account closed date**. This conflicts with the tech doc (store subscription `deactivated_at`, "not `account.closed_at`"); asked in Jira comment 59767 (point 2). Reopen + close again is also asked there (point 3) | Boundary cases around `account.closed_at`. Where `closed_at` ≠ the store subscription's `deactivated_at`, a mismatch is a **question for the PO**, not a defect, until point 2 is answered |
| Q4 | After closure, no operations run on the items: they can only be assigned, or discarded from this page. Assigned after closure = counted; discarded = not counted | Count = items assigned after closing that have not been discarded. Negative: discarded items drop out of the count |
| Q5 | Total mail items = items from before closing + items assigned after closing, so New ≤ Total | Check Total = old + new for every seeded account |
| Q6 | The count updates after any action: Discard, page refresh or navigating back to the report (not necessarily live) | Check the count after Discard, F5, and leaving and returning; no live-update case |
| Q7 | Sorting behaves the same as the other columns | Compare with an existing sortable column (Closing Date): toggle, indicator, pagination, search, reset on reopen |
| Q8 | "Applicable store" = the store the operator is logged into | Negative: another store's items of the same account are never counted or discarded |
| Q9 | Headers "New Items After Closing" and "Total mail items"; 0 is grey and not a link; Figma is outdated on the label | UI check against these labels; the Figma label difference is not a defect |

### PO / developer replies on Jira (2026-11-04)

| Point of comment 59767 | Reply | Effect on test design |
|---|---|---|
| 1. Is the count clickable? | PO Amr Ibrahim (comment 59802): **No, the count is not clickable** | AC-G09: no value (0 or above) opens anything; the operator identifies the accounts by the count and uses Discard (AC-07 covered) |
| 2. closed_at vs deactivated_at | Developer Nada Rabea (comment 59776): in all four account closure cases `account.closed_at` equals `account_instore_subscription.deactivated_at`. QA check on beta (store 101, latest subscription per account): 10,476 closed subscriptions, 0 differences; the 99 differences are only on Transferred (4) / Unsubscribed (6) subscriptions, which are not listed in the report (mailboxes 14956, 20301 return 0 rows) | Conflict closed: the row's Closing Date = the account closed date. AC-G02 fully testable |
| 3. Reopen and close again | PO (comment 59802): **the count starts again from 0** after the account is closed again | AC-G10: after reopen + re-close only items assigned after the latest closing count |

**Jira:** Question comment [59767](https://softxpert.atlassian.net/browse/PSM-12437?focusedCommentId=59767) posted on PSM-12437 (2026-11-04): clickable count, closing-date source vs the tech doc, reopen and close again.

**Readiness after answers:** Ready for test design. All questions are answered (PO comment 59802, developer comment 59776).
