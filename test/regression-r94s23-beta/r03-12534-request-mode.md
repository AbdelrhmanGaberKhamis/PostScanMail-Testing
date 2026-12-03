Target: https://operatorbeta.postscanmail.com/
Type: R94 regression — PSM-12534 close REQUEST mode at Atlanta + Manager confirm/reject (smoke TC-12/14)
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

## Cases to run (11)
- R-TC-12 (PSM-T38283) — [Operator][Functional] check that operator should send a close request and see "Your request has been sent successfully."
- R-TC-13 (PSM-T38284) — [Operator][Functional] check that the system should create no Discard request and change no item status while the close request is pending
- R-TC-18 (PSM-T38289) — [Operator][Functional] check that the account should appear in Reports → Closed Accounts only after the Manager confirms the close request
- R-TC-14 (PSM-T38285) — [Manager][Functional] check that Super Admin should confirm the operator's close request from the customer profile and the account should become Closed
- R-TC-15 (PSM-T38286) — [Manager][Functional] check that items should be preserved after the Manager confirms the close request with no system Recycle, pending Scan and Shred canceled and the customer Discard still pending
- R-TC-57 (PSM-T38329) — [Operator][API] check that the system should cancel pending customer requests except Discard and create no Recycle request after the Manager confirms a close request
- R-TC-59 (PSM-T38331) — [Manager][Functional] check that the system should cancel every pending request except Discard when the Manager confirms the close request of an account that has all request types pending
- R-TC-16 (PSM-T38287) — [Operator][Functional] check that operator should not be able to send a second close request while one is pending
- R-TC-46 (PSM-T38318) — [Operator][API] check that the system should return success for a close request and create a close-request record without changing items
- R-TC-48 (PSM-T38320) — [Operator][API] check that the system should reject a duplicate close request with error code 9438
- R-TC-17 (PSM-T38288) — [Manager][Functional] check that a rejected close request should leave the account, its subscription and its items unchanged

## DATA (fresh accounts created 2026-12-02 for this regression; Active, 1583 accepted at Anaheim; password = defaults.password)
- **t1** = qa.r94reg.t1@softxpertdev.com — "QA R94T1", account 820505 (#142448), user 814671. Atlanta mbx 132 (sub 472927, site 1248, alias 839876). Items (item id/barcode): ATL: 6189973/124534 [scan pending], 6189974/124535 [shred pending], 6189975/124536 [discard pending], 6189976/124537, 6189977/124538
- **t2** = qa.r94reg.t2@softxpertdev.com — "QA R94T2", account 820506 (#382930), user 814672. Atlanta mbx 147 (sub 472928, site 1248, alias 839877). Items (item id/barcode): ATL: 6189978/124539 [scan pending], 6189979/124540 [discard pending], 6189980/124541, 6189981/124542
- t1 = the "tat1" (request → Manager CONFIRMS); t2 = the "tat2" (request → duplicate request rejected → Manager REJECTS). Operator operator_atlanta (Atlanta, site 1248; request mode — verify store setting 70 is still unset first). If the Atlanta web login hangs, inject the API token into localStorage auth_token + auth_token_date.
- ALSO record for PSM-12707 TC-74 (PSM-T38887): while t1's close request is pending, Atlanta Reports → Closed Accounts must NOT list t1 (this is the same check as TC-18 part 1 — report it as an extra line R-12707-TC-74).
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


# Reference — test/psm-12534/04-tat2-request-reject.md (procedure only; data superseded by DATA above)
Target: https://operatorbeta.postscanmail.com/
Type: PSM-12534 request via API, duplicate, Manager rejection — TC-46, 48, 16, 17
env: beta

# 04 — tat2 (stateful — run in order)
tat2 = qa.psm12534.t2@softxpertdev.com, account 814098, Atlanta mailbox 128, subscription 467232. Items: 124527 Scan · 124528 Discard · 124529–124531 none.

## Baseline
1. api: psm12534-op_atl.item-by-barcode for 124527, 124528, 124529 → record.

## TC-46 (PSM-T38318) API close request
1. api: psm12534-op_atl.close(account_id=814098, subscription_ids=[467232], reason=QA PSM-12534 API request) → 200 success; the account stays Active; items unchanged (item-by-barcode).

## TC-48 (PSM-T38320) duplicate request
1. The same call again → rejected with error code 9438 (record status and message).

## TC-16 (PSM-T38287) UI second request
1. operator_atlanta → Customers → 128 → close action → reason → submit → expect it is not possible (error, disabled button or a pending-request message). Record it.

## TC-17 (PSM-T38288) Manager rejects
1. manager_super_admin → https://managerbeta.postscanmail.com/dashboard/customers/814098 (or the "Operator Requests" menu) → find the pending close request → reject / decline it. Record the path and message.
2. api item-by-barcode 124527, 124528, 124529 → unchanged vs the baseline (Scan pending, Discard pending, no Recycle), account_status 1, subscription 1. If the Manager offers no reject action, mark TC-17 BLOCKED and record what is offered.
