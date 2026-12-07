Target: https://operatorbeta.postscanmail.com/
Type: R94 regression — PSM-12534 direct operator closure (smoke TC-01/02/08/45)
env: beta

# Regression run rules (R94 S2 + R94 S3 regression on BETA, 2026-12-02)
- This is a REGRESSION re-run of already-tested stories. Run ONLY the R-lines listed under "Cases to run", in the listed order. Every other TC in the reference files below is OUT OF SCOPE — skip it.
- For each R-line, the procedure is the matching TC section in the story spec files (reference below) and the full steps / expected results in the story's cases JSON. When a section names accounts, items, barcodes or mailbox numbers from the original run, REPLACE them with the DATA block of this file. Original data (qa.psm12534.* etc.) is used only where the DATA block says so.
- Business rules that CHANGED after the story runs (they override the reference files):
  - PSM-12734 (tester 2026-11-26): on a closed/deactivated/unsubscribed store subscription, Move to folder, Star (favorite), Download and Email as PDF are ALLOWED (UI + API) on items assigned before AND after the deactivation; every other operation is restricted for both. The old K1 (403 code 123 consent) is FIXED: the API now rejects a restricted operation with **422 code 9499** (PSM-12810, 12813–12819, 12834 retested fixed 2026-12-01/02). Transfer of a covered item shows the subscription restriction, not "no active mailboxes".
  - PSM-12707: an operator-closed or Manager-closed subscription keeps its items with NO Discard requests (PSM-12534); a customer unsubscribe/close creates automatic Discard - Pending requests.
- Data you may change: ONLY the accounts in your DATA block (destructive steps approved by the tester for them). Never touch other accounts, team accounts (mona/nada/Rafik/Amr/Mostafa or containing "team"), or another executor's accounts. Never create accounts, never pay.
- Developer dashboard: logs only (Queued Events, Email, Automation Triggers). NEVER run any command (Renew Storage etc.) unless your DATA block explicitly allows a specific command for a specific accountId.
- Beta is slow (page loads up to 60–150 s, occasional 500 on /login): wait; ONE retry = infra. Close the 2FA recommendation (Cancel) and "Share Your Feedback" (X) popups.
- Every console error / failed network call is a defect except known noise (404 on item images / store logo / favicon, Zoho, HelpScout Beacon, WebSocket on logout, "Route not found" on /operators/actions/me). Screenshot every case (pass and fail). For every failure record the request, the HTTP status + body, errors[].uuid and the UTC time.
- Verdict per R-line: PASS / FAIL (defect, with evidence) / BLOCKED (reason) / QUESTION (expected looks wrong vs the rules — give what you observed). Return a table: R-id | Zephyr key | verdict | one-line evidence (ids, values, times).
- API helper (never prints tokens): `MSYS_NO_PATHCONV=1 node tools/psm_op.js <operatorEmail | user:<customerEmail>> <METHOD> "<path>" ['<json>'] > "<SESSION_DIR>/logs/<name>.log"` (base https://ml-api-beta.maillabs.com/api/v2). Read-only DB: `MSYS_NO_PATHCONV=1 node tools/pma.js "SELECT …"` (SELECT only). Passwords: environments/beta.json defaults.password (all qa.r94reg.* accounts use it).

## Cases to run (17)
- R-TC-08 (PSM-T38279) — [Operator][Functional] check that the account should appear in Reports → Closed Accounts only after a successful closure with Total mail items equal to all its items at the store
- R-TC-01 (PSM-T38272) — [Operator][Functional] check that operator should close an account directly from the customer profile and see "Account [name - mailbox] has been closed."
- R-TC-45 (PSM-T38317) — [Operator][API] check that the system should return 200 success:true for a direct close and keep item statuses
- R-TC-02 (PSM-T38273) — [Operator][Functional] check that the system should keep items without requests in their current status and create no Recycle request after an operator closure
- R-TC-03 (PSM-T38274) — [Operator][Functional] check that the system should cancel the customer's pending Scan request when the operator closes the account
- R-TC-04 (PSM-T38275) — [Operator][Functional] check that the system should cancel the customer's pending Shred request when the operator closes the account
- R-TC-05 (PSM-T38276) — [Operator][Functional] check that the customer's pending Discard request should stay "Recycle Pending" when the operator closes the account
- R-TC-10 (PSM-T38281) — [Operator][Functional] check that Total mail items should count every item still at the store after closure with only Discard requests left pending and exclude recycled, shipped and picked-up items
- R-TC-58 (PSM-T38330) — [Operator][Functional] check that the system should cancel every pending request except Discard when the operator closes an account that has all request types pending
- R-TC-60 (PSM-T38332) — [Operator][API] check that only Discard operations should stay pending for the closed account after closure and no Recycle request should be created
- R-TC-56 (PSM-T38328) — [Operator][API] check that the Closed Accounts list API should return items_count equal to all of the account's items at the store
- R-TC-11 (PSM-T38282) — [Operator][Functional] check that "New Items After Closing" should show 0 right after closure and count only items assigned later
- R-TC-27 (PSM-T38298) — [Operator][Functional] check that the activity/action log should record the operator closure with no Recycle entries
- R-TC-29 (PSM-T38300) — [Operator][Functional] check that operator should see "already closed" when closing an account that is already Closed
- R-TC-49 (PSM-T38321) — [Operator][API] check that the system should reject closing an already-Closed account
- R-TC-30 (PSM-T38301) — [Operator][Functional] check that double-clicking Close should create only one closure
- R-TC-31 (PSM-T38302) — [Manager][Functional] check that reopening an operator-closed account should return the items with only their Discard requests still pending and remove the account from Closed Accounts

## DATA (fresh accounts created 2026-12-02 for this regression; Active, 1583 accepted at Anaheim; password = defaults.password)
- **a4** = qa.r94reg.a4b@softxpertdev.com — "QA R94A4B", account 833658 (#143025), user 830983. Anaheim mbx 43 (sub 484700, site 101, alias 844533). Items (item id/barcode): ANA: 6197745/860775 [scan pending], 6197746/860776 [shred pending], 6197747/860777 [discard pending], 6197748/860778, 6197749/860779, 6197750/860780, 6197751/860781, 6197752/860782
- **a6** = qa.r94reg.a6b@softxpertdev.com — "QA R94A6B", account 833659 (#850175), user 830984. Anaheim mbx 44 (sub 484701, site 101, alias 844534). Items (item id/barcode): ANA: 6197753/860783 [scan pending], 6197754/860784 [discard pending], 6197755/860785
- a4 = the "ta4" of the reference (main closure; its item #0 Scan, #1 Shred, #2 Discard pending; others none). a6 = the "ta6" (TC-30 double-click close, then TC-31 Manager reopen).
- TC-49 second account: the pre-release closed account 814090 (sub 467217) — API close attempt only (read-only).
- TC-11: after the closure assign ONE new item to a4 through Upload By Customer.
## How to build states on your accounts (all approved for YOUR DATA accounts only)
- Customer requests: `node tools/psm_op.js user:<email> POST /items/actions/open '{"ids":[<itemId>]}'` (Scan), `/items/actions/shred '{"ids":[..],"ddc":0}'`, `/items/actions/recycle '{"ids":[..],"ddc":0}'` (Discard).
- Assign MORE items to your accounts: Operator → Upload New Mail → Upload By Customer (search the mailbox number) with test/psm-12419/envelope-sample.png, or `node tools/psm_bulk_upload.js <operatorEmail> <n> test/psm-12419/envelope-sample.png "<SESSION_DIR>/screenshots"` then lock + complete-assign one of YOUR new pending ops (`node tools/psm12734_data.js assign <operatorEmail> <opId> <userId> <aliasId>`; list pending ops with `node tools/psm12734_data.js find <operatorEmail> <site> <mailbox>` and take only ops created by your own upload). Large Envelope / Package: `UPLOAD_TYPE="Large Envelope" node tools/psm_bulk_upload.js …`.
- Customer deactivates / unsubscribes a store address: Mailbox → Settings → Mailing Addresses (address row action, record the exact labels) — keep at least one other active address so the account stays Active, unless your case closes the account.
- Operator closes a store subscription / account: Operator → Customers → <mailbox> → Close Account (Anaheim and DEMO = direct close; Atlanta = close REQUEST confirmed by Manager).
- Manager (helmy, https://managerbeta.postscanmail.com/dashboard/customers/<accountId>): confirm/reject close requests, Close Account (tick single subscriptions on multi-address accounts), Reopen Account, Suspend, Remote Login. If Reopen returns 422 for the owner email, append nothing — these accounts already have @softxpertdev.com emails; record it.
- Item checks: `node tools/psm_op.js anaheim-admin@softxpertdev.com GET "/items/actions/barcode?barcode=<barcode>"` (last_mail_operation: operation_id 8 Scan, 9 Shred, 10 Discard/Recycle, 5 Ship; last_status_id; cancellation), or the API catalogs named in the reference (tokens: `node integration/psm_tokens.js` / `node integration/psm12707_tokens.js`; if a catalog entry has the old account baked in, call the same path with psm_op.js instead).
- Mailbox numbers in the reference files (29657, 33885, 118, 18182 …) are the OLD accounts: use your DATA mailbox numbers.
- Steps/expected: releases/R94/R94 S2/PSM-12534 - Preserve Mail Items When an Operator Closes or Requests to Close an Account/02_Test-Cases/PSM-12534_cases.json


# Reference — story common facts (original run; data superseded by DATA above)
Common facts for every PSM-12534 spec (prepared 2026-11-12 on beta) — included in each executor prompt; not a spec on its own.

- Story: PSM-12534 "Preserve Mail Items When an Operator Closes or Requests to Close an Account" (status Ready for Testing). Zephyr cycle PSM-R4.
- Zephyr keys: TC-01..44 = PSM-T(38271+n) (TC-01 = PSM-T38272 … TC-44 = PSM-T38315); TC-45..65 = PSM-T(38272+n) (TC-45 = PSM-T38317 … TC-65 = PSM-T38337).
- Full steps of every TC are in `releases/R94/R94 S2/PSM-12534 - Preserve Mail Items When an Operator Closes or Requests to Close an Account/02_Test-Cases/PSM-12534_cases.json` (fields id, title, preconditions, steps[action,data,expected]). Read the TCs your spec names and execute their steps, but SUBSTITUTE the test data from your spec (the JSON's "TA-1 / mailbox 16680 / qa.psm12534@" placeholders are NOT the real accounts). Test data sheet: same folder, `PSM-12534_test-data.md`.
- EXPECTED RULES (tester-confirmed, these win over the JSON wording):
  1. Operator closure (direct or Manager-confirmed request) creates NO Discard/Recycle request for items without one; items keep their status (stay at the store).
  2. Pending customer requests (Scan, Shred, Pickup, manual shipment) are CANCELED by the closure, EXCEPT a customer Discard, which STAYS "Recycle Pending" (pending).
  3. A pending automated shipment blocks the closure (API 403, error code 188); an in-progress (locked) operation blocks it too.
  4. Only the operator's own store subscription is closed (multi-store account stays Active at the other store).
  5. Closure texts are unchanged; the log shows the closure. Both operator roles (Admin, Operator) can close and discard.
  6. Closed Accounts report checks are REGRESSION (the PO removed that AC on 2026-11-11): a failure there is still a defect but tag it "regression – Closed Accounts report".
- Close mode: setting 70 = 1 at Anaheim (6), Albuquerque (920) → direct close. Atlanta (1146) has no row → close REQUEST, which the Manager confirms from the customer profile.
- Logins (environment `beta`, handles in environments/beta.json; password = handle's password field, never print it):
  - Operator portal https://operatorbeta.postscanmail.com/ — operator_admin (anaheim-admin@, Admin, site 101), operator_role (Operator role, site 101), operator_atlanta (site 1248), operator_albuquerque (site 1022; its web login may hang → log in via API POST https://ml-api-beta.maillabs.com/api/v2/operators/actions/auth {email,password,rememberMe:true} and set localStorage auth_token = token and auth_token_date = Date.now(), then reload).
  - The portal can show a logo splash up to ~60 s: wait for the login form (up to 120 s). Close 2FA-recommendation (Cancel) / feedback (X) popups.
  - Manager https://managerbeta.postscanmail.com/ — manager_super_admin (helmy). Customer profile = https://managerbeta.postscanmail.com/dashboard/customers/<accountId> (tabs Profile, USPS Form 1583, …; top actions "Remote Login", "Close Account"; closed accounts show "Reopen Account").
  - Mailbox https://appbeta.postscanmail.com/login — ta* handles (customers).
  - Developer dashboard https://ml-api-beta.maillabs.com/developer-dashboard — dev_dashboard (Logs → Email shows sent emails).
- Operator UI: Customers (top menu) → search box (mailbox or name) → open profile → "Close Account" (dialog with reason, Confirm/Cancel). Reports → Closed Accounts = https://operatorbeta.postscanmail.com/reports/closed-accounts (search "Mailbox or Name", per-row "Discard", "Discard Selected (n)", columns Mailbox | Area ID | Customer | Business Name | Closing Date | Total mail items | New Items After Closing). Mail → Assign Mail for pending items.
- API checks (run_api.js --env beta, catalogs integration/psm/psm12534_*_api.json; one catalog per identity: psm12534-op_ana, psm12534-op_role, psm12534-op_atl, psm12534-op_abq, psm12534-cust_a1, psm12534-noauth):
  - `item-by-barcode(barcode)` → read `last_mail_operation.operation_id` (8 Scan, 9 Shred, 10 Discard/Recycle, 5 Ship, 14 storage/assigned), `last_mail_operation.last_status_id` (Scan pending 1, Shred pending 13, Recycle Pending 9, Ship pending 17), `last_mail_operation.mail_operation_cancellation_id` (non-null = canceled), `item_mail.last_status_id`, `mail_operations[]` (full history), `user.account.account_status` (1 Active, 0 Closed), `user.account.latest_account_store_subscription.subscription_status` (1 active, 5 closed by operator).
  - `close(account_id, subscription_ids=[...], reason)`, `close-no-ids(account_id, reason)`, `closed-accounts(site, search)`, `customers-search(site, search)`, `recycle-account-items(account_ids=[...])`, `lock-operation(op_id=[...])`, `complete-assign(op_id=[...], user_id, alias_id)`.
  - A new Recycle request created by the system shows as a new mail_operations entry with operation_id 10 created at closure time — that is a FAIL (rule 1), except for a customer Discard that already existed.
- Never touch accounts/items assigned to another spec. Close only your own browser session.
- Every console error / failed network call is a defect, except known noise: 404 on item images, store logo/favicon, Zoho, HelpScout Beacon. Screenshot every scenario (pass and fail).
- Bug steps must be click-by-click with real URLs and the account email (never the password).


# Reference — test/psm-12534/01-ta4-direct-close.md (procedure only; data superseded by DATA above)
Target: https://operatorbeta.postscanmail.com/
Type: PSM-12534 main direct closure (TA-4) — TC-34, 36, 08, 01, 45, 02, 03, 04, 05, 10, 58, 60, 37, 56, 11, 27, 65, 29, 49, 38
env: beta

# 01 — Direct operator closure of ta4 (stateful — run in order, in one session)
Account ta4 = qa.psm12534.a4@softxpertdev.com, account 814102, Anaheim mailbox 29657, subscription 467237, alias 837583, user 806723.
Items: 859124 Scan pending · 859131 Shred pending · 859132 customer Discard (Recycle Pending) · 859125, 859133, 859134, 859135 no request. Do NOT discard ta4 (spec 10 uses it).

## Baseline
1. api: psm12534-op_ana.item-by-barcode for 859124, 859131, 859132, 859125, 859133, 859134, 859135 → record last_mail_operation (operation_id / last_status_id / cancellation) and the mail_operations count of each. Account status 1, subscription status 1.

## TC-34 (PSM-T38305) + TC-36 (PSM-T38307) Close dialog, Cancel
1. Log in as operator_admin → Customers → search 29657 → open the "QA A4PSM12534" profile.
2. Click "Close Account" → dialog with a reason field and Confirm / Cancel; record the full dialog text (TC-36: it must NOT promise automatic recycling/discarding of mail items — if it does, TC-36 FAILS).
3. Click Cancel → the dialog closes and the account stays Active (api item-by-barcode 859125 → account_status 1).

## TC-08 part 1 (PSM-T38279, regression) not in the report before closure
1. Reports → Closed Accounts, search 29657 → no row.

## TC-01 (PSM-T38272) + TC-45 (PSM-T38317) Close directly
1. Customers → 29657 profile → "Close Account" → reason "QA PSM-12534 closure" → Confirm.
2. Expect the success message "Account [QA A4PSM12534 - 29657] has been closed." (record the exact text). Network: POST …/accounts/814102/account-store-subscriptions/actions/close → 200 with success (TC-45: record status and body).
3. Reload → status Closed.

## TC-02, 03, 04, 05, 10, 58, 60 (PSM-T38273 / 38274 / 38275 / 38276 / 38281 / 38330 / 38332) item results
1. api: psm12534-op_ana.item-by-barcode for all 7 barcodes. Expect: 859124 Scan CANCELED (not pending); 859131 Shred CANCELED; 859132 Discard STILL Recycle Pending (last_status_id 9, not canceled); 859125 / 859133 / 859134 / 859135 have NO new operation_id 10 entry and the same status as the baseline. account_status 0, subscription_status 5.
2. TC-60: exactly one pending operation remains for the account (the Discard on 859132); the closure created no Recycle.
3. TC-58 note: ta4 has Scan, Shred and Discard (no Pickup / manual shipment) — record which request types were covered.

## TC-08 part 2, TC-37 (PSM-T38308), TC-56 (PSM-T38328), TC-10 — Closed Accounts report (regression)
1. Reports → Closed Accounts, search 29657 → one row: Mailbox 29657, Customer "QA A4PSM12534", Closing Date = today, Total mail items = 7 (every item still at the store), New Items After Closing = 0.
2. api: psm12534-op_ana.closed-accounts(site=101, search=29657) → items_count 7, new_items_after_closing_count 0.

## TC-11 (PSM-T38282) New Items After Closing
1. api: psm12534-op_ana.lock-operation(op_id=[20814953]) → 200; api: psm12534-op_ana.complete-assign(op_id=[20814953], user_id=806723, alias_id=837583) → 200 (item 859263).
2. Closed Accounts, search 29657 → New Items After Closing = 1, Total = 8.

## TC-27 (PSM-T38298) Activity log
1. Find the operator activity / action log for 29657 (Reports, or the customer profile's log/history) → a closure entry by anaheim-admin with the reason; no Recycle/Discard entries created by the closure. If the Operator app has no such log, check the Manager customer profile → "Activity Log" tab (https://managerbeta.postscanmail.com/dashboard/customers/814102).

## TC-65 (PSM-T38337) closure email
1. Log in to the developer dashboard (dev_dashboard) → Logs → Email, search qa.psm12534.a4@softxpertdev.com → the closure email sent at closure time. Open it: it must not say items will be recycled/discarded automatically. Record subject and body.

## TC-29 (PSM-T38300) + TC-49 (PSM-T38321) already closed
1. Operator: Customers → 29657 profile → record whether "Close Account" is still offered; if it is, try it → expect an "already closed" style error and no change.
2. api: psm12534-op_ana.close(account_id=814102, subscription_ids=[467237], reason=QA again) → expect a 4xx rejection; record code and message. Run the same on the pre-release closed account: close(account_id=814090, subscription_ids=[467217], reason=QA again) → 4xx.

## TC-38 (PSM-T38309) Closed Accounts at 1024 and 768 px
1. Resize to 1024×768, open Closed Accounts, search 29657 → row and counts fully visible and readable (screenshot). Repeat at 768×1024.


# Reference — test/psm-12534/07-ta6-double-click-reopen.md (procedure only; data superseded by DATA above)
Target: https://operatorbeta.postscanmail.com/
Type: PSM-12534 double submit + Manager reopen — TC-30, 31
env: beta

# 07 — ta6 (stateful)
ta6 = qa.psm12534.a6@softxpertdev.com, account 814103, Anaheim mailbox 14913, subscription 467238. Items: 859128 Scan · 859129 Discard · 859130 none. Checks: api psm12534-op_ana.item-by-barcode.

## Baseline
1. item-by-barcode 859128, 859129, 859130 → record.

## TC-30 (PSM-T38301) double-click Confirm
1. operator_admin → Customers → 14913 → Close Account → reason → double-click "Confirm" quickly → one success; the network shows one close call (or a second one rejected without side effects).
2. item-by-barcode: 859128 Scan canceled, 859129 still pending, 859130 no Recycle; exactly one closure.

## TC-31 (PSM-T38302) Manager reopen
1. manager_super_admin → https://managerbeta.postscanmail.com/dashboard/customers/814103 → "Reopen Account" → confirm → Active.
2. item-by-barcode: 859128 Scan still canceled (NOT pending again), 859129 Discard still pending, 859130 unchanged; account_status 1.
3. Log in to Mailbox as ta6 → the 3 items are listed; request a Scan on 859130 (open the item → Scan) → accepted.
4. operator_admin → Closed Accounts, search 14913 → no row.
