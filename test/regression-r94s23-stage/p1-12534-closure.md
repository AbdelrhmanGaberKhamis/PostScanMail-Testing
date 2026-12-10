Target: https://operatorstage.postscanmail.com/
Type: R94 STAGE — PSM-12534 smoke (operator closure / close request / discard)
env: stage

# ENVIRONMENT = STAGE (this overrides every beta URL and host below)
- **URLs:**
  - Operator: https://operatorstage.postscanmail.com/
  - Mailbox: https://appstage.postscanmail.com/login
  - Manager: https://managerstage.postscanmail.com/ (helmy / 1234)
  - API: https://ml-api-stage.maillabs.com/api/v2
  - Developer dashboard: https://ml-api-stage.maillabs.com/developer-dashboard (admin / 1234)
- **API helpers:** prefix every helper call with `MSYS_NO_PATHCONV=1 PSM_API=https://ml-api-stage.maillabs.com/api/v2` (tools/psm_op.js, tools/psm12734_data.js). tools/psm_bulk_upload.js also needs `OP_URL=https://operatorstage.postscanmail.com/` and `PW_CHANNEL=chrome`. Do not use the integration/psm catalogs: they point at beta.
- **No database access on stage.** Verify through the API, the UI and the Developer dashboard Logs (read-only).
- **Accounts:** stage data is re-seeded and masked. Only these are prepared, all with password 12345678:
  - the qa.r94stg.* accounts in your DATA block;
  - the operators anaheim-admin@, denize@ (Operator role, Anaheim), albuquerque-admin@, atlanta-admin@, and abdelrahman.gaber@ (DEMO).
- **Tester rules:**
  - Before any PSM-12734 covered-item check, the store option "Require USPS Form 1583 for Mail Operations" (Operator → Settings → Advanced Settings) must be UNCHECKED. Uncheck it if needed and record its original state.
  - When a step needs payment, ALWAYS add the test card first: 4111 1111 1111 1111, CVV 123, expiry 12/2030, billing 1950 W Corporate Way, Anaheim, CA 92801. Never buy shipping labels.
  - Close mode: on prestage, store 6's setting had to be fixed by the tester. If the direct-close message says "Your request has been sent successfully." while the account closes at once, record it as a QUESTION (data).
- **Release check:** this pass is SMOKE only.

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

## Cases to run (7)
- R-TC-01 (PSM-T38272) — [Operator][Functional] check that operator should close an account directly from the customer profile and see "Account [name - mailbox] has been closed."
- R-TC-45 (PSM-T38317) — [Operator][API] check that the system should return 200 success:true for a direct close and keep item statuses
- R-TC-02 (PSM-T38273) — [Operator][Functional] check that the system should keep items without requests in their current status and create no Recycle request after an operator closure
- R-TC-08 (PSM-T38279) — [Operator][Functional] check that the account should appear in Reports → Closed Accounts only after a successful closure with Total mail items equal to all its items at the store
- R-TC-22 (PSM-T38293) — [Operator][Functional] check that operator should discard preserved items from Closed Accounts creating Recycle requests only for that account's items at the operator's store
- R-TC-12 (PSM-T38283) — [Operator][Functional] check that operator should send a close request and see "Your request has been sent successfully."
- R-TC-14 (PSM-T38285) — [Manager][Functional] check that Super Admin should confirm the operator's close request from the customer profile and the account should become Closed

## DATA (fresh accounts created for this regression; Active, Form 1583 accepted; password = defaults.password)
- **a4** = qa.r94stg.a4@softxpertdev.com — "QA R94SA4", account 610120 (#194341), user 587673. Anaheim mbx 13534 (sub 273463, site 101, alias 781085). Items (item id/barcode): ANA: 6484097/876474 [scan pending], 6484120/876497 [shred pending], 6484121/876498 [discard pending], 6484122/876499, 6484123/876500, 6484124/876501
- **t1** = qa.r94stg.t1@softxpertdev.com — "QA R94ST1", account 610121 (#112127), user 587674. Anaheim mbx 87439 (sub 273464, site 101, alias 781086). Items (item id/barcode): ANA: 6484125/876502 [scan pending], 6484126/876503, 6484127/876504
- FIRST determine the Anaheim close mode on stage: the store setting value is obfuscated ("Zoho"), so observe it. Close **t1** first (Operator → Customers → t1 mailbox → Close Account): if a close REQUEST is sent ("Your request has been sent successfully.") run TC-12 on t1 and TC-14 (Manager confirms) and then use a Manager-confirmed closure of a4 for TC-01/02/45 checks (note the mode in every verdict); if it closes DIRECTLY, t1 = the direct-close account and TC-12/TC-14 are BLOCKED (no request-mode store, same as beta B2).
- a4 = main closure account: item #0 Scan, #1 Shred, #2 Discard pending, #3–#5 none. TC-02: after closure Scan + Shred canceled, Discard still pending, no Recycle. TC-08: Reports → Closed Accounts lists a4 with Total = all its items. TC-22: Discard a4's row in Closed Accounts → only a4's items.
- Steps/expected: releases/R94/R94 S2/PSM-12534 - Preserve Mail Items When an Operator Closes or Requests to Close an Account/02_Test-Cases/PSM-12534_cases.json
- STAGE SMOKE: ignore any DR-PSM line or account named in the text above that is not in your Cases list / DATA block (e.g. s3, DR-PSM-12635/12813/12808). For TC-65/TC-67 (API) use u1's covered items: GET /items list; Pickup, Discard, Shred, Forward (never pay), Return, Consolidate → 422 9499/9501 with the 1583 option unchecked. For TC-45 add the test card first if the plan step asks for payment.
## How to build states on YOUR DATA accounts (stage; always prefix PSM_API=https://ml-api-stage.maillabs.com/api/v2)
- Customer requests: `node tools/psm_op.js user:<email> POST /items/actions/open '{"ids":[<itemId>]}'` (Scan), `/items/actions/shred '{"ids":[..],"ddc":0}'`, `/items/actions/recycle '{"ids":[..],"ddc":0}'` (Discard).
- More items: Operator → Upload New Mail → Upload By Customer (search the mailbox) with test/psm-12419/envelope-sample.png, or `OP_URL=https://operatorstage.postscanmail.com/ PW_CHANNEL=chrome node tools/psm_bulk_upload.js <operatorEmail> <n> test/psm-12419/envelope-sample.png "<SESSION_DIR>/screenshots"` then assign ONLY your own new pending ops (`node tools/psm12734_data.js find|assign …`). Large Envelope: `UPLOAD_TYPE="Large Envelope"`.
- Customer deactivates / unsubscribes an address: Mailbox → Settings → Mailing Addresses (keep another active address unless the case closes the account).
- Operator closes: Operator → Customers → <mailbox> → Close Account. Manager (helmy): /dashboard/customers/<accountId> → confirm/reject close requests, Close Account (tick single subscriptions), Reopen, Remote Login.
- Item checks: `node tools/psm_op.js anaheim-admin@softxpertdev.com GET "/items/actions/barcode?barcode=<barcode>"` (operation_id 8 Scan, 9 Shred, 10 Discard, 5 Ship; status ids: 17 Forward Pending, 18 Forward Canceled — READ statuses before any destructive step).
- VERIFY every precondition from live data before a destructive action; if it is not met, mark the case BLOCKED instead of proceeding.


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


# Reference — test/psm-12534/03-tat1-request-mode.md (procedure only; data superseded by DATA above)
Target: https://operatorbeta.postscanmail.com/
Type: PSM-12534 close REQUEST mode at Atlanta + Manager confirm — TC-35, 12, 13, 18, 14, 15, 57, 59
env: beta

# 03 — tat1 (stateful — run in order, in one session)
tat1 = qa.psm12534.t1@softxpertdev.com, account 814096, Atlanta mailbox 118, subscription 467230. Items: 124522 Scan · 124523 Shred · 124524 Discard · 124525, 124526 none. Operator operator_atlanta (setting 70 unset → request mode). Manager manager_super_admin.
Item checks: api: psm12534-op_atl.item-by-barcode(barcode=…).

## Baseline
1. api item-by-barcode 124522, 124523, 124524, 124525, 124526 → record.

## TC-35 (PSM-T38306) request dialog
1. operator_atlanta → Customers → 118 → open the profile → click the close action (label may be "Request to Close" or "Close Account") → record the dialog title, labels, reason field and buttons. Cancel → nothing sent.

## TC-12 (PSM-T38283) send the request
1. Open it again → reason "QA PSM-12534 request" → submit → expect "Your request has been sent successfully." (record the exact text); network: POST …/accounts/814096/account-store-subscriptions/actions/close → 200.

## TC-13 (PSM-T38284) while pending
1. api item-by-barcode for all 5 → identical to the baseline (Scan/Shred still pending, Discard pending, no new Recycle), account_status 1.

## TC-18 part 1 (PSM-T38289, regression) not in the report yet
1. Reports → Closed Accounts, search 118 → no row.

## TC-14 (PSM-T38285) Manager confirms
1. manager_super_admin → https://managerbeta.postscanmail.com/dashboard/customers/814096 → find the pending close request (profile banner or the "Operator Requests" menu) with the operator's reason → confirm the closure ("Close Account" / approve) → success; reload → account and Atlanta subscription Closed, request no longer pending. Record the exact path used.

## TC-15 (PSM-T38286), TC-57 (PSM-T38329), TC-59 (PSM-T38331) after confirmation
1. api item-by-barcode for all 5 → 124522 Scan CANCELED, 124523 Shred CANCELED, 124524 Discard STILL Recycle Pending, 124525/124526 no new Recycle (operation_id 10) and unchanged. account_status 0.

## TC-18 part 2
1. operator_atlanta → Reports → Closed Accounts, search 118 → row present, Total mail items 5. api: psm12534-op_atl.closed-accounts(site=1248, search=118).


# Reference — test/psm-12534/10-ta2-mobile-and-discard.md (procedure only; data superseded by DATA above)
Target: https://operatorbeta.postscanmail.com/
Type: PSM-12534 mobile width + manual Discard — TC-39, 26, 40, 22, 23, 25 (run AFTER specs 01 and 05)
env: beta

# 10 — ta2 at 375 px, then Discard (stateful — run in order)
ta2 = qa.psm12534.a2@softxpertdev.com, account 814099, Anaheim mailbox 68377, subscription 467233. Items: 859253 Scan · 859254, 859255, 859256 none.
ta4 (account 814102, mailbox 29657) and tam Anaheim (account 814100, mailbox 18182) are already closed by specs 01 and 05.
Checks: api psm12534-op_ana.item-by-barcode.

## Baseline
1. item-by-barcode 859253, 859254, 859125, 859261 → record.

## TC-39 (PSM-T38310) close at 375 px
1. Viewport 375×812. operator_admin → Customers → 68377 → Close Account → reason → Confirm → success (screenshot each step; record layout problems).
2. item-by-barcode 859253 Scan CANCELED, 859254–859256 no Recycle.

## TC-26 (PSM-T38297) cancel the Discard
1. (375 px) Reports → Closed Accounts → search 68377 → Discard → Cancel → no recycle-account-items call; items unchanged.

## TC-40 (PSM-T38311) + TC-22 (PSM-T38293) Discard at 375 px
1. Discard → confirm → success toast. The counts shown match desktop.
2. 859253–859256 → Recycle requests (operation_id 10) created now.

## TC-23 (PSM-T38294) other closed accounts unaffected
1. ta4 items 859125 and 859133 → still no Recycle (unchanged). Desktop Closed Accounts, search 29657 → Total unchanged.

## TC-25 (PSM-T38296) Discard Selected
1. Desktop 1440 px: Closed Accounts → select rows 29657 (ta4) and 18182 (tam) → "Discard Selected (2)" → confirm → success.
2. ta4 items (859124, 859125, 859131, 859133, 859134, 859135, 859263) and tam Anaheim items (859261, 859262) → Recycle requests; 859132 / 859260 (customer Discard) keep a single Recycle each (no duplicate).
