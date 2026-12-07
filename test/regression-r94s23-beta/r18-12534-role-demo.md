Target: https://operatorbeta.postscanmail.com/
Type: R94 regression — PSM-12534 Operator role + manual-shipment store (DEMO)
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

## Cases to run (4)
- R-TC-63 (PSM-T38335) — [Operator][Functional] check that an operator with the Operator role should close an account with the same preservation result as an Admin operator
- R-TC-64 (PSM-T38336) — [Operator][Functional] check that an operator with the Operator role should discard preserved items from Closed Accounts only for their own store
- R-TC-61 (PSM-T38333) — [Operator][Functional] check that operator should close an account with a pending shipment at a manual-shipment store and the pending shipment should be canceled
- R-TC-62 (PSM-T38334) — [Operator][API] check that the system should return 200 for a close with a pending manual shipment and the shipment request should be canceled

## DATA (fresh accounts created 2026-12-02 for this regression; Active, 1583 accepted at Anaheim; password = defaults.password)
- **r1** = qa.r94reg.r1b@softxpertdev.com — "QA R94R1B", account 833663 (#237091), user 830988. Anaheim mbx 48 (sub 484706, site 101, alias 844538). Items (item id/barcode): ANA: 6197764/860794 [scan pending], 6197765/860795 [discard pending], 6197766/860796
- **d1** = qa.r94reg.d1@softxpertdev.com — "QA R94D1", account 820511 (#860578), user 814677. DEMO mbx 4029 (sub 472934, site 111, alias 839882). Items (item id/barcode): DEMO: 6190063/133959, 6190064/133960 [discard pending], 6190065/133961
- r1 = the "ta3" (Operator role operator_role = qa.psm12419.op@ closes, then discards from Closed Accounts).
- d1 = the "tad" at DEMO (instore 8, site 111, manual shipping labels). Operator operator_demo = abdelrahman.gaber@softxpertdev.com (if its login fails with the default password → TC-61/62 BLOCKED, do not reset anything). Before TC-61 the customer d1 must create a MANUAL shipment (Forward) request for item #0 in the Mailbox (DEMO brand, log in at the DEMO mailbox URL if appbeta rejects the brand; d1 has no payment card — if the Forward needs payment or cannot be submitted, TC-61/62 are BLOCKED with the exact message).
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


# Reference — test/psm-12534/06-ta3-operator-role.md (procedure only; data superseded by DATA above)
Target: https://operatorbeta.postscanmail.com/
Type: PSM-12534 Operator role — TC-63, 64
env: beta

# 06 — ta3 with operator_role (stateful)
ta3 = qa.psm12534.a3@softxpertdev.com, account 814097, Anaheim mailbox 23221, subscription 467231. Items: 859257 Scan · 859258 Discard · 859259 none. Checks: api psm12534-op_role.item-by-barcode (fall back to psm12534-op_ana if the role token is refused, and record that).

## Baseline
1. item-by-barcode 859257, 859258, 859259 → record.

## TC-63 (PSM-T38335) Operator role closes
1. Log in as operator_role (Operator role) → Customers → 23221 → Close Account → reason → Confirm → success.
2. item-by-barcode: 859257 Scan CANCELED, 859258 Discard still pending, 859259 no Recycle; account_status 0.

## TC-64 (PSM-T38336) Operator role discards its own store only
1. operator_role → Reports → Closed Accounts → search 23221 → Discard → confirm → success.
2. 859257 / 859259 now have Recycle requests; ta4's item 859125 (account 814102) is unchanged.


# Reference — test/psm-12534/09-tad-demo-manual-shipment.md (procedure only; data superseded by DATA above)
Target: https://operatorbeta.postscanmail.com/
Type: PSM-12534 manual-shipment store (DEMO) — TC-61, 62
env: beta

# 09 — tad at DEMO (stateful — run in order)
tad = qa.psm12534.d1@softxpertdev.com, account 814101, DEMO mailbox 3629, subscription 467236 (store DEMO, instore 8, brand 8, site 111, Mailbox Manual Shipping Label, display_shipment_rates = 0). DEMO has no setting-70 row → it closes DIRECTLY (no row = direct).
Items: 133956 pending MANUAL shipment (op 20814989, operation 5, status 17, carrier "Kotb from Manager" custom) · 133957 customer Discard (op 20814990, Recycle Pending 9) · 133958 none.
Operator: operator_demo (abdelrahman.gaber@softxpertdev.com). Checks: api psm12534-op_demo.item-by-barcode.

## Baseline
1. item-by-barcode 133956, 133957, 133958 → record (account_status 1, subscription 1).

## TC-61 (PSM-T38333) UI close with a pending manual shipment
1. operator_demo → Customers → search 3629 → open "QA D1PSM12534" → "Close Account" → "Close Account" in the dialog.
2. Expect: the closure is NOT blocked (manual shipments do not block, unlike automated ones) → success alert "Account [QA D1PSM12534 - 3629] has been closed."; record the network call POST …/accounts/814101/account-store-subscriptions/actions/close (status + body).
3. item-by-barcode: 133956 shipment request CANCELED (no longer pending 17), 133957 Discard STILL Recycle Pending (9), 133958 no Recycle (no new operation 10). account_status 0.

## TC-62 (PSM-T38334) API result of the same closure
1. From the TC-61 network capture: HTTP 200 {"status":1,"data":{"success":true,...}}. Then api: psm12534-op_demo.close(account_id=814101, subscription_ids=[467236], reason=QA again) → rejected (already closed); record the code. Item states unchanged by this second call.
