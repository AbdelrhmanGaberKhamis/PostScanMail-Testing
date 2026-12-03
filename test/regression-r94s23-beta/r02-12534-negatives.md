Target: https://operatorbeta.postscanmail.com/
Type: R94 regression — PSM-12534 blocked closures + auth/authz/API negatives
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

## Cases to run (12)
- R-TC-06 (PSM-T38277) — [Operator][Functional] check that operator should not be able to close an account with a pending automated shipment and the account and items should stay unchanged
- R-TC-47 (PSM-T38319) — [Operator][API] check that the system should return 403 code 188 when closing with a pending automated shipment
- R-TC-09 (PSM-T38280) — [Operator][Functional] check that an account whose closure was rejected should not appear in Reports → Closed Accounts
- R-TC-07 (PSM-T38278) — [Operator][Functional] check that operator should not be able to close an account with an in-progress operation and the account and items should stay unchanged
- R-TC-41 (PSM-T38312) — [Operator][Authentication] check that an operator whose session expired should be sent to login when clicking Close and the account should stay Active
- R-TC-42 (PSM-T38313) — [Operator][Authentication] check that a logged-out user opening Reports → Closed Accounts by URL should be redirected to login
- R-TC-43 (PSM-T38314) — [Operator][Authorization] check that an operator of another store should not find or close the account in the Customers list
- R-TC-50 (PSM-T38322) — [Operator][API] check that the system should return 401 for the close endpoint without a token
- R-TC-51 (PSM-T38323) — [Operator][API] check that the system should reject another store's operator token on the close endpoint and close nothing
- R-TC-52 (PSM-T38324) — [Mailbox][API] check that the system should reject a customer token on the operator close and recycle endpoints
- R-TC-53 (PSM-T38325) — [Operator][API] check that the system should reject a subscription ID that belongs to another account and close nothing
- R-TC-54 (PSM-T38326) — [Operator][API] check that the system should return 422 when account_store_subscription_ids is missing

## DATA (fresh accounts created 2026-12-02 for this regression; Active, 1583 accepted at Anaheim; password = defaults.password)
- **a7** = qa.r94reg.a7@softxpertdev.com — "QA R94A7", account 820504 (#243124), user 814670. Anaheim mbx 14 (sub 472926, site 101, alias 839875). Items (item id/barcode): ANA: 6189993/860601 [scan pending], 6189994/860602
- **ta1 is REUSED READ-ONLY** for the blocked-closure cases: qa.psm12534.a1@softxpertdev.com, account 814095, Anaheim mbx 33885, sub 467229, item 859248 = pending AUTOMATED shipment. FIRST verify (item-by-barcode 859248) that the automated shipment is still pending and the account Active; if not, TC-06/TC-47/TC-41/TC-50–54 that rely on it are BLOCKED (do not create a shipment). Every close attempt on ta1 must be REJECTED; if a closure ever succeeds, stop and report it as a FAIL immediately.
- a7 = the "ta7" (TC-07): lock the Scan op of a7 item #0 (find its op id via item-by-barcode last_mail_operation_id) and try to close → must be blocked. TC-53: close(account_id=814095, subscription_ids=[a7's Anaheim sub]) → rejected, nothing closed.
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


# Reference — test/psm-12534/02-ta1-blocked-and-negatives.md (procedure only; data superseded by DATA above)
Target: https://operatorbeta.postscanmail.com/
Type: PSM-12534 blocked closures + auth/authz/API negatives — TC-06, 47, 09, 07, 41, 42, 43, 50, 51, 52, 53, 54
env: beta

# 02 — ta1 (never closed) and ta7 (stateful — run in order)
ta1 = qa.psm12534.a1@softxpertdev.com, account 814095, Anaheim mailbox 33885, subscription 467229. Items: 859245 Scan · 859246 Shred · 859247 Discard · 859248 pending AUTOMATED shipment · 859249–859252 none.
ta7 = qa.psm12534.a7@softxpertdev.com, account 814105, mailbox 35778, subscription 467240, item 859136 with Scan op 20814974.
After EVERY negative: api: psm12534-op_ana.item-by-barcode(barcode=859245) and (barcode=859248) → account_status still 1, subscription 1, requests unchanged. ta2's subscription 467233 (account 814099) must also stay active (check item 859253).

## Baseline
1. api: psm12534-op_ana.item-by-barcode for 859245, 859246, 859247, 859248, 859249, 859253 → record.

## TC-06 (PSM-T38277) UI close blocked by the automated shipment
1. operator_admin → Customers → 33885 → "Close Account" → reason "QA blocked" → Confirm → expect a blocking error (record the text); the account stays Active; all items unchanged vs the baseline.

## TC-47 (PSM-T38319) API 403 / 188
1. api: psm12534-op_ana.close(account_id=814095, subscription_ids=[467229], reason=QA blocked) → expect 403 with error code 188; nothing changed.

## TC-09 (PSM-T38280, regression) rejected closure not in the report
1. Reports → Closed Accounts, search 33885 → no row.

## TC-07 (PSM-T38278) in-progress operation blocks the closure (ta7)
1. api: psm12534-op_ana.lock-operation(op_id=[20814974]) → 200 (the Scan of 859136 is now in progress).
2. operator_admin → Customers → 35778 → Close Account → reason → Confirm → expect a blocking error; record the text and the API response from the network log. api item-by-barcode 859136 → unchanged; account_status 1.

## TC-41 (PSM-T38312) expired session
1. Open the 33885 profile, remove localStorage auth_token in the page (simulated expiry), click "Close Account" → Confirm → expect a redirect to login / 401; the account stays Active.

## TC-42 (PSM-T38313) logged-out deep link
1. Fresh context (no session): open https://operatorbeta.postscanmail.com/reports/closed-accounts → expect a redirect to the login page, no data shown.

## TC-43 (PSM-T38314) other-store operator
1. Log in as operator_atlanta → Customers → search 33885 and "A1PSM12534" → not found; it cannot be closed.

## TC-50 (PSM-T38322) no token
1. api: psm12534-noauth.close(account_id=814095, subscription_ids=[467229], reason=x) → 401.

## TC-51 (PSM-T38323) another store's operator token
1. api: psm12534-op_atl.close(account_id=814095, subscription_ids=[467229], reason=x) → rejected (401/403/404); nothing closed.

## TC-52 (PSM-T38324) customer token
1. api: psm12534-cust_a1.close(account_id=814095, subscription_ids=[467229], reason=x) → rejected (401/403); api: psm12534-cust_a1.recycle-account-items(account_ids=[814095]) → rejected; nothing changed.

## TC-53 (PSM-T38325) subscription of another account
1. api: psm12534-op_ana.close(account_id=814095, subscription_ids=[467233], reason=x) → rejected (4xx); ta2 (item 859253) and ta1 both stay active.

## TC-54 (PSM-T38326) missing ids
1. api: psm12534-op_ana.close-no-ids(account_id=814095, reason=x) → 422 with a validation error for account_store_subscription_ids.
