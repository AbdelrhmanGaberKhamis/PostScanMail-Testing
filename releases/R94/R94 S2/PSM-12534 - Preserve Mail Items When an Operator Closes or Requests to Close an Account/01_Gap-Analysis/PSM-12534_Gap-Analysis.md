# Gap Analysis: PSM-12534 – Preserve Mail Items When an Operator Closes or Requests to Close an Account

| Item | Value |
|---|---|
| Sprint / Status | R94 S2 (active) / To Do; priority Medium; reporter Amr Ibrahim mohamed |
| Readiness | **Ready for test design** (2026-11-10): all questions answered (section 6). Q1 = current behavior, to be confirmed by the live check |
| Developer | mostafa ahmed (PSM-12535 Technical Document, PSM-12536 Development, PSM-12537 Code Refine, PSM-12539 Bug Fixing); code review Reem Elbanna (PSM-12538) |
| Related stories (not linked in Jira) | PSM-12419 Assign Mail Items to Closed Accounts, PSM-12437 Closed Accounts "New Items After Closing" (R94 S1); PSM-12707 / PSM-12734 / PSM-12725 and bug PSM-12635 (same closed-account / deactivated-subscription area this release) |

## Sources reviewed

| Source | Result |
|---|---|
| Story description + ACs | Read: 9 ACs in 5 groups |
| Comments | None (0) |
| Attachments | None |
| Linked issues / remote links | None. Sub-tasks PSM-12535…12542 only |
| Technical Document (PSM-12535) | **Empty** (To Do, no description, no comments) |
| Figma | **No design linked** in the story or sub-tasks. The story has no new UI, so this is a limitation only for the Closed Accounts report and the closure dialogs' texts |
| Knowledge base | `01_PSM_System_Overview.md`: Operator restrictions (line 282: operators cannot close an account with a pending close request, which goes to PSM admins), D.16 (550–556: closure by customer/operator/admin, close individual store subscriptions, close requests from stores, reopen; *pending items are canceled; items recycled*), E.2 rules (617: *closing an account or mailbox cancels pending requests*), K closure guards (783), I.1 (808: daily deletion of closed accounts' images), Process table (860: *account closure → pending requests canceled, items recycled*). All **Confirmed** |
| Earlier answers (PSM-12419 / PSM-12437, R94 S1) | Discard on the Closed Accounts report recycles **all** remaining items of the account **at the operator's store**; "applicable store" = the store the operator is logged into; the row's Closing Date = `account.closed_at`; the report count is not clickable |

## 1) Acceptance criteria summary

| ID | Area | Acceptance criterion |
|---|---|---|
| AC-01 | Existing validations | All current closure / closure-request validations still apply (pending or in-progress requests, etc.) |
| AC-02 | Existing validations | A rejected closure or closure request changes nothing on the account, its subscriptions or its items |
| AC-03 | Closure | Operator closure keeps every item's status; no Discard requests are created or submitted |
| AC-04 | Closure request | Operator close request creates no Discard requests and keeps item statuses, also when the request is later completed |
| AC-05 | Closure | The account appears in Operator → Reports → Closed Accounts only after closure succeeds, with the correct item count per store |
| AC-06 | Multi-store | For a multi-subscription account, each store sees only its own items and count |
| AC-07 | Multi-store | Closing / requesting closure doesn't change item statuses at other stores |
| AC-08 | Manual Discard | Operators can manually discard preserved items from Closed Accounts with the existing rules |
| AC-09 | Manual Discard | Manual Discard affects only the selected account's eligible items at the operator's store |
| AC-10 | Consistency | Preserved items and counts are the same on Web Operator and Mobile Operator; closure and manual Discard work on both |

## 2) Gaps, ambiguities and missing negative paths

| # | Priority | Type | Finding | Evidence | Suggested AC |
|---|---|---|---|---|---|
| G-01 | High | Contradiction | Today closure **cancels pending requests** (scan, ship, pickup, shred…) and recycles items (KB, Confirmed). The story says items "retain their existing statuses". Not stated: are pending customer requests still canceled (status changes from Pending to Canceled) or kept pending — and if kept, can operators still process a scan/ship request for a Closed account? | AC-03, AC-04; KB line 617, 555, 860 | When an operator closes an account, pending requests are <canceled as today / kept>; no Recycle request is created; items with no request keep their status |
| G-02 | High | Missing AC | Scope by actor is undefined. The story covers only **operator** closure and close requests. Customer self-closure, Manager (admin) closure and the **system** auto-closure (renewal job after suspension) are not mentioned — do they still auto-create Discard requests? PSM-12734 says customer closure keeps the current behavior for active-subscription items, so the closure paths would behave differently. | Title, AC-03/04; KB D.16 (close by customer, operator, admin, system); PSM-12734 "Close account" AC | Only operator-initiated closure (direct or via request) preserves items; customer, Manager and system closure keep the current auto-Discard behavior — or list the paths that change |
| G-03 | High | Missing AC | The close-**request** flow is not described: the operator's request goes to PSM admins (Manager → Pending requests). AC-04 says "when the closure request is subsequently completed" but not who completes it, whether the Manager's completion path also skips Discard, what happens when the request is **rejected/canceled**, and whether items received while the request is pending are affected. | AC-04; KB line 282, 382 (Manager pending requests, account close requests) | When a Manager approves an operator's close request, no Discard requests are created; when the Manager rejects it, the account and items are unchanged |
| G-04 | High | Ambiguity | Multi-store scope of an operator closure: does an operator at store A close the **whole account** (all store subscriptions) or only store A's subscription? AC-06/07 imply other stores' items exist and keep their status, but not whether the account becomes Closed for store B and whether it appears in store B's Closed Accounts report. | AC-05–AC-07; KB D.16 (close individual store subscriptions); memory rule: Closed account = all subscriptions closed | An operator closure closes <the account at all stores / only this store's subscription>; each store's Closed Accounts report lists the account with that store's own item count |
| G-05 | Medium | Missing AC | "Correct mail item count" is not defined. The report counts only items of this store in assign/scan/rescan-completed states, not trashed/deleted (PSM-12437 tech doc). With statuses now preserved, items with pending/frozen requests, items in storage, already-shipped/picked-up/recycled items and items with a customer-created Recycle request may or may not count. | AC-05, AC-10; PSM-12437 tech doc filters | Total mail items = items at this store that are <list statuses>; items already shipped, picked up, recycled or shredded are not counted |
| G-06 | Medium | Missing negative | Existing Discard / Shred requests created **by the customer before closure**: kept pending, processed, or canceled? And does the closure-blocking validation (in-progress requests) still block when an item is locked by an operator? | AC-01, AC-03 | Customer-created Discard/Shred requests pending at closure time are <kept / canceled> |
| G-07 | Medium | Uncovered | Data clean-up after closure: the daily job deletes images of closed accounts (21:00/22:00) and closure can obscure personal data ("Closed & Deleted"). With items preserved, operators need the images and recipient data to identify and discard them. Undefined whether "close + delete data" also preserves items. | KB I.1 line 808, D.16 (optional data deletion) | Preserved items keep their images until discarded; or state that image deletion is out of scope |
| G-08 | Medium | Uncovered | Reopen after operator closure: preserved items return to the mailbox with their statuses; the account leaves the Closed Accounts report; storage fees for the closed interval (linked to bug PSM-12635 and PSM-12725) — are preserved items charged storage from the reopen date? | KB D.16 (reopen); PSM-12635, PSM-12725 | After reopen, preserved items are available with their pre-closure status and no storage is charged for the closed interval |
| G-09 | Medium | Missing negative | Server-side enforcement is not stated: operator of another store can't close the account or discard its items; customer / Manager-remote tokens can't call the operator close or recycle endpoints; no token → 401; closing an already-Closed account or a second close request while one is pending → validation error; double-submit of Close creates one closure. | AC-01, AC-09; KB line 282 (pending close request), K (783) | The API rejects these with 401/403/422 and leaves items unchanged |
| G-10 | Medium | Ambiguity | Mobile Operator (AC-10): it's not stated which version/build, whether Mobile Operator has the Close account / Request close actions and the Closed Accounts report at all, or only the counts. | AC-10 | List the Mobile Operator screens in scope and the build to test |
| G-11 | Low | Uncovered | Customer communication: closure confirmation dialog text and the closure email may say items "will be recycled". Not stated whether texts change. | KB D.12 (emails) | Closure dialog and email no longer mention automatic recycling (provide the text) |
| G-12 | Low | Uncovered | Records: the account activity / action log for an operator closure (no Discard entries), and accounts closed before release (already have Discard requests — no migration?). | AC-03 | Log entry "Account closed by operator" with no Recycle entries; no change to accounts closed before release |
| G-13 | Low | Uncovered | Concurrency: an operator assigns a new item while another operator closes the account; two operators discard the same closed account at once. | AC-08 | — |

## 3) Potential risks

| # | Priority | Risk | Mitigation |
|---|---|---|---|
| R-01 | High | Closure logic is shared by customer, Manager, operator and system paths. Removing auto-Discard for operators could change the other paths too (or leave them inconsistent with PSM-12734). | Regression: close by customer, by Manager and by the renewal job, and confirm their Discard behavior matches the PO's answer to Q2 |
| R-02 | High | Pending requests left on a Closed account may stay in operator work queues and be completed and charged to a Closed account (billing on a closed statement). | Clarify Q1; test queues (Open/Scan, Ship, Pickup) after closure and the account statement after completion |
| R-03 | Medium | Preserved items keep accruing storage and are charged on reopen (bug PSM-12635 shows closed-period items are charged from the original assignment date). | Test reopen + Renew Storage on a preserved-item account; check storage rows (DB, read-only) |
| R-04 | Medium | Report count mismatches between Web and Mobile Operator, or between stores of a multi-store account. | Seed a multi-store account (e.g. account 178: stores 101 / 1022 / 1248) and compare UI + API counts per store |
| R-05 | Low | Daily image deletion removes images of preserved items. | Check a preserved item's images the day after closure |

## 4) Affected areas

| Area | App | Impact | Regression focus |
|---|---|---|---|
| Customer profile → Close account (operator) | Operator Web + Mobile | No auto-Discard on closure | Closure validations, confirmation dialog, success message |
| Request to close account (operator → PSM admins) | Operator, Manager → Pending requests | No auto-Discard on request and on completion | Request creation, approve, reject, duplicate request blocked |
| Closure engine (`SubscriptionRenewalClosureAndSuspensionService` and closure services) | API | Shared logic | Customer self-closure, Manager closure, system auto-closure, single store-subscription closure |
| Pending operation requests | Operator queues, Mailbox | Cancel vs keep on closure | Open/Scan, Ship, Pickup, Shred, Consolidation queues |
| Reports → Closed Accounts | Operator Web + Mobile | Account appears after closure, per-store counts | Total mail items, New Items After Closing (PSM-12437), search, sort, Discard / Discard Selected |
| Manual Discard (`recycleAccountsItems`) | Operator + API | Only operator's store, selected account | Recycle requests, confirmation, undo |
| Reopen account | Operator, Manager | Preserved items return | Item statuses, report removal, storage |
| Storage renewal | API (daily job), Mailbox statements | Preserved items over time | Bug PSM-12635, story PSM-12725 |
| Daily clean-up jobs (images of closed accounts) | API | Preserved item images | Item images after the 21:00/22:00 job |
| Closure emails / activity log | Email, Operator, Manager | Wording, log entries | Dev Dashboard → Logs → Email / Queued Events |

## 5) Questions for the PO

| # | Question | Type | Closes |
|---|---|---|---|
| Q1 | When an operator closes an account (or the close request completes), what happens to items with **pending customer requests** (scan, ship, pickup, shred, discard)? Today they are canceled. Should they still be canceled, or stay pending — and if pending, may operators still process them? | **Blocking** | G-01, G-06, R-02 |
| Q2 | Does the change apply only to **operator**-initiated closure? Do customer self-closure, Manager closure and the system auto-closure still create Discard requests automatically? | **Blocking** | G-02, R-01 |
| Q3 | For an operator **close request**: who completes it (Manager → Pending requests?), does that completion also skip Discard, and what happens to the account and items when the request is rejected or canceled? | **Blocking** | G-03 |
| Q4 | For a multi-store account, does an operator closure close the whole account (all stores) or only the operator's store subscription? Should the account appear in every store's Closed Accounts report with that store's own count? | **Blocking** | G-04, R-04 |
| Q5 | Which item statuses are included in "the correct mail item count" (e.g. items with pending requests, in storage, already recycled/shipped)? | Non-blocking | G-05 |
| Q6 | Should preserved items keep their images and recipient data (daily image deletion, "Closed & Deleted" option)? | Non-blocking | G-07, R-05 |
| Q7 | After reopening, should preserved items be charged storage only from the reopen date (as in PSM-12635 / PSM-12725)? | Non-blocking | G-08, R-03 |
| Q8 | Which Mobile Operator screens are in scope (Close account, Request close, Closed Accounts report, Discard), and which build should be tested? | Non-blocking | G-10 |
| Q9 | Do the closure confirmation dialog or the closure email mention automatic recycling, and should their text change? | Non-blocking | G-11 |
| Q10 | Should the account activity/action log show the operator closure, and are accounts closed before the release left as they are? | Non-blocking | G-12 |

## 6) Answers (tester, 2026-11-10)

| # | Answer | Effect on test design |
|---|---|---|
| Q1 | Follow the **current** behavior for pending requests. Verify it live on beta with an account that has pending Scan, Shipment, Shred and Discard requests | Live check pending (see below); the TCs then assert the observed current behavior for pending requests, and only the auto-Discard is removed |
| Q2 | Scope = **operator** closure only. Manager closure is a separate story (not assigned to this tester) | Customer / Manager / system closure are out of scope; regression only (they keep their current behavior) |
| Q3 | Two modes, set by a DB configuration: the operator **closes directly**, or **requests** closure. Confirmed in the beta DB — see below | TCs for both modes |
| Q4 | An operator at store A closes **only store A's subscription**; the account is Closed only when all its subscriptions are closed | Multi-store TCs: store B's subscription and items unchanged |

### Q3 – DB / code confirmation (beta, read-only, 2026-11-10)

| Finding | Evidence |
|---|---|
| The switch is `app_settings.id = 70` **`operator_can_close_account_store_subscription`**, stored in `instore_extra_settings` | DB |
| The Operator web app reads it from the **brand** settings (`GET brands/{brand}/extra-settings`): `canCloseAccountStoreSubscription = !setting || setting_value === "1"` → no row or "1" = **direct close**; any other value = **close request** | Operator bundle (customer-profile chunk) |
| Both modes call the same endpoint `POST accounts/{id}/account-store-subscriptions/actions/close` `{account_store_subscription_ids, close_account_store_subscription_reason}`; the API decides. Success texts: "Account [name - mailbox] has been closed." / "Your request has been sent successfully."; errors: already closed, already has a pending close request (9438), has pending/frozen operations | Operator bundle |
| Setting 70 = **1** for instores **6** (Anaheim, site 101), **920** and **1269** → operator **closes directly**; every other store has no row / 0 → **close request**. (Instore 6 showed a bad value "Zoho" earlier on 2026-11-10; the tester set it to 1.) The Operator web app reads the row of the brand store (brand 6 = instore 6) | DB + live `brands/6/extra-settings` |
| Requests are stored in `account_instore_subscription_close_request` (operator_id, close_reason). Since 2026-05: 74 completed by **Admin/Manager** (subscription Closed, actor 1), 12 overtaken by the system closure, 5 removed with the subscription still Active (rejected/cancelled), 19 still open | DB |
| Direct operator closures (actor 2) still happen on brand 6 (e.g. instore 6 sub 235326 by operator 188 on 2026-11-04), so the API may not enforce the same rule as the UI | DB — **question for the developer** |

### Further answers (tester, 2026-11-10)

| # | Answer | Effect on test design |
|---|---|---|
| Q3 (modes) | Setting 70 in the DB decides the mode: "1" = operator **closes directly**; "0" (any other value) = operator **requests** closure. In request mode the **Manager** opens the customer profile and confirms the close | Write every case for **both** modes: direct close, and request → Manager confirms from the customer profile (plus request rejected / still pending) |
| Q1 (live check) | Use a **new test account** at Anaheim with pending Scan, Shipment, Shred and Discard requests | Result recorded below once the check is run |
| Q5 | "Total mail items" = **all items still at the store**, whatever their status | Count TCs include items with pending requests; shipped / picked-up / recycled / shredded items drop out |
| Q6 / Q7 | Images and storage are **out of scope** (PSM-12725 / PSM-12635) | Light regression only |
| Q1 (setup) | Register the new Anaheim account, then a Super Admin marks ID verification / Form 1583 as accepted in Manager before raising the requests | Same setup for execution data |
| Q8 | AC-10 "Mobile Operator" = the Operator **web app at mobile width** (responsive), not the native app | Responsive TCs for Closed Accounts, customer-profile Close and Discard |
| Q9 | No text change; check the closure dialog / email as they are, and flag them only if they still promise automatic recycling | UI TC on the dialog / email text |
| Q10 | The account activity/action log shows the operator closure with **no** Recycle entries; accounts closed before the release keep their existing Discard requests (no migration) | Log TC; one regression TC on an account closed before release |

### Q1 – live check of the CURRENT behavior (beta, 2026-11-10 16:35–16:38 UTC)

Setup: account **814090** (abdelrhman.gaber+222888@softxpertdev.com, mailbox **16680**, Anaheim instore 6 / site 101, subscription 467217), created in Manager, activated through Manager → Remote Login (registration payment step, test card), Form 1583 set to **Accepted** in Manager (USPS Form 1583 tab). Six items assigned by operator anaheim-admin@ (lock + complete-assign); customer requests raised through the Mailbox API.

| Item | Before closure | After operator closure |
|---|---|---|
| 6127845 | Scan Pending | Scan **Canceled** → new Recycle created by the system → **Recycle Complete** |
| 6181411 | Shred Pending | Shred **Canceled** → **Recycle Complete** |
| 6181412 | Recycle Pending (customer) | the customer's Recycle request → **Recycle Complete** |
| 6181416 | Forward Pending (automated shipment 353301) | **Blocked the closure** (see below); after the customer deleted the shipment: Forward Canceled → **Recycle Complete** |
| 6181413 | Assign Complete (no request) | **Recycle Complete** |
| 6181419 | Assign Complete (no request) | **Recycle Complete** |

| Finding | Effect on test design |
|---|---|
| **Pending automated shipment blocks the operator closure**: `POST accounts/814090/account-store-subscriptions/actions/close` → **403, code 188 "Account has pending automated shipments"** (`extra_data.mailbox_numbers ["16680"]`) | Existing validation (AC-01): negative TC "closure rejected while a shipment is pending; items unchanged" |
| With no shipment pending, closure succeeded (200 `{success:true}`): account Closed, subscription Closed, `deactivated_by_actor` 2 (Operator), `deactivated_by_id` 188 | Direct-close mode works at Anaheim (setting 70 = 1) |
| **Pending Scan and Shred requests are canceled** by the closure | Q1 answer = keep this: TCs expect Scan / Shred → Canceled |
| **Today every item is recycled at once** (system-created Recycle requests created **and completed** in the same second, `created_by` NULL) — not left pending | This is exactly what PSM-12534 removes: after the change, items without a request must stay **Assign Complete**, with no system Recycle request |
| The customer's own pending Recycle request was completed by the closure | **Open follow-up (asked below):** after the change, should a customer-created pending Discard stay pending, be canceled, or complete as today? |

Test data note: account 814090 is now **Closed** (all six items Recycle Complete). Reopen it from Manager (or create a new one the same way) before execution.

**Follow-up answer (tester, 2026-11-10, corrected in Phase 2):** a Discard (Recycle) request the **customer** created before the closure is **canceled** like the other pending requests. On an operator closure every pending customer request (Scan, Shred, Discard, …) is canceled, a pending automated shipment still blocks the closure, and **no Discard request is created** by the closure.

### Expected behavior used for test design (operator closure, both modes)

| Item state before closure | Expected after closure (PSM-12534) |
|---|---|
| No request (Assign Complete / scanned) | Unchanged; **no** system Recycle request |
| Scan Pending / Shred Pending (customer) | **Canceled** (current behavior kept) |
| Recycle Pending (customer) | **Stays Recycle Pending** (not canceled) — tester correction 2026-11-12 |
| Pending automated shipment | Closure **rejected** (403, code 188); account and items unchanged |
| Close-request mode | Same results when the Manager confirms the close from the customer profile; nothing changes while the request is pending or if it is rejected |

**Phase 2 review answers (tester, 2026-11-10):** after an operator closure **no item has a pending request** (every pending customer request is canceled, including Rescan, Pickup, Consolidation and Return); reopening returns the items **without** pending requests; at a **manual-shipment** store (e.g. DEMO, instore 8 / site 111, display_shipment_rates = 0) a pending shipment does **not** block the closure and is **canceled**; both operator roles (**Admin** and **Operator**) can close and discard (REQ-07).

**Correction (tester, 2026-11-12) — supersedes the Discard part of the answers above:** pending **Discard (Recycle) requests are NOT canceled** by an operator closure; they stay **Recycle Pending**. Every other pending customer request is still canceled, a pending automated shipment still blocks the closure, and the closure itself creates no Discard request. Reopening returns the items with only their Discard requests still pending. Test cases TC-05, 10, 15, 31, 57, 58, 59, 60 were updated in the CSV and in Zephyr.
