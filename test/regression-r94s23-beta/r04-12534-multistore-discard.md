Target: https://operatorbeta.postscanmail.com/
Type: R94 regression — PSM-12534 multi-store closure + Closed Accounts discard (smoke TC-22)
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

## Cases to run (10)
- R-TC-19 (PSM-T38290) — [Operator][Functional] check that operator should close only their own store's subscription of a multi-store account while the account stays Active at the other store
- R-TC-20 (PSM-T38291) — [Operator][Functional] check that closing at store A should not change the statuses of the account's items at store B
- R-TC-21 (PSM-T38292) — [Operator][Functional] check that each store's Closed Accounts report should show only its own items and count for a multi-store account
- R-TC-44 (PSM-T38315) — [Operator][Authorization] check that an operator of another store should not see the closed account in their Closed Accounts report
- R-TC-24 (PSM-T38295) — [Operator][Functional] check that discarding a multi-store closed account should not affect its items at the other store
- R-TC-55 (PSM-T38327) — [Operator][API] check that recycle-account-items should create Recycle requests only for the operator's store items of the selected account
- R-TC-22 (PSM-T38293) — [Operator][Functional] check that operator should discard preserved items from Closed Accounts creating Recycle requests only for that account's items at the operator's store
- R-TC-23 (PSM-T38294) — [Operator][Functional] check that discarding one closed account should not affect other closed accounts' items
- R-TC-26 (PSM-T38297) — [Operator][Functional] check that cancelling the Discard confirmation should create no Recycle request
- R-TC-25 (PSM-T38296) — [Operator][Functional] check that "Discard Selected" should discard the eligible items of every selected closed account

## DATA (fresh accounts created 2026-12-02 for this regression; Active, 1583 accepted at Anaheim; password = defaults.password)
- **m1** = qa.r94reg.m1b@softxpertdev.com — "QA R94M1B", account 833660 (#360928), user 830985. Anaheim mbx 45 (sub 484702, site 101, alias 844535); Albuquerque mbx 451 (sub 484703, site 1022, alias 844535). Items (item id/barcode): ANA: 6197756/860786 [discard pending], 6197757/860787, 6197758/860788 · ABQ: 6197788/117036 [scan pending], 6197789/117037, 6197790/117038
- **c1** = qa.r94reg.c1b@softxpertdev.com — "QA R94C1B", account 833661 (#812688), user 830986. Anaheim mbx 46 (sub 484704, site 101, alias 844536). Items (item id/barcode): ANA: 6197759/860789 [scan pending], 6197760/860790, 6197761/860791
- **c2** = qa.r94reg.c2b@softxpertdev.com — "QA R94C2B", account 833662 (#142016), user 830987. Anaheim mbx 47 (sub 484705, site 101, alias 844537). Items (item id/barcode): ANA: 6197762/860792, 6197763/860793
- m1 = the "tam" (Anaheim + Albuquerque). c1 / c2 = the closed-account pair for TC-22/23/25/26: first CLOSE both directly (operator_admin → Close Account), then: TC-26 cancel the Discard on c1, TC-22 Discard c1 (only c1's items change), TC-23 c2 untouched by it, TC-25 Discard Selected with c2 + m1's Anaheim row.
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


# Reference — test/psm-12534/05-tam-multistore.md (procedure only; data superseded by DATA above)
Target: https://operatorbeta.postscanmail.com/
Type: PSM-12534 multi-store account — TC-19, 20, 21, 44, 24, 55
env: beta

# 05 — tam (stateful — run in order)
tam = qa.psm12534.m1@softxpertdev.com, account 814100. Anaheim mailbox 18182 (subscription 467234): 859260 Discard · 859261, 859262 none. Albuquerque mailbox 52 (subscription 467235): 116487 Scan · 116488, 116489 none.
Anaheim checks: api psm12534-op_ana.item-by-barcode; Albuquerque checks: api psm12534-op_abq.item-by-barcode. Keep the Anaheim items (spec 10 discards them).

## Baseline
1. item-by-barcode for all 6 → record.

## TC-19 (PSM-T38290) close only the operator's own store
1. operator_admin → Customers → 18182 → Close Account → reason → Confirm → success.
2. item-by-barcode 859261 → its subscription (467234) status 5; account_status stays 1 (Active, the Albuquerque subscription is still active). item-by-barcode 116488 → its subscription status 1.

## TC-20 (PSM-T38291) the other store is unchanged
1. Albuquerque: 116487 Scan STILL pending, 116488 / 116489 unchanged. Anaheim: 859260 Discard still pending, 859261 / 859262 no Recycle.

## Close at Albuquerque
1. Log in as operator_albuquerque (token injection if the login hangs) → Customers → 52 → Close Account → reason → Confirm → success. item-by-barcode 116487 → Scan CANCELED; account_status 0 now.

## TC-21 (PSM-T38292, regression) each report shows its own items
1. Anaheim (operator_admin) Closed Accounts, search 18182 → Total mail items 3. api psm12534-op_ana.closed-accounts(site=101, search=18182).
2. Albuquerque (operator_albuquerque) Closed Accounts, search 52 → Total 3. api psm12534-op_abq.closed-accounts(site=1022, search=52).

## TC-44 (PSM-T38315) another store cannot see it
1. operator_atlanta → Closed Accounts, search 18182, 52 and "M1PSM12534" → no row. api psm12534-op_atl.closed-accounts(site=1248, search=M1PSM12534) → none.

## TC-24 (PSM-T38295) discard at Albuquerque only
1. operator_albuquerque → Closed Accounts → row 52 → Discard → confirm → success toast.
2. op_abq item-by-barcode 116487 / 116488 / 116489 → Recycle requests; op_ana item-by-barcode 859260 / 859261 / 859262 → UNCHANGED (no new Recycle). The Anaheim report row 18182 still shows Total 3.

## TC-55 (PSM-T38327) API recycle-account-items scope
1. api: psm12534-op_abq.recycle-account-items(account_ids=[814100]) → 200 (nothing left at Albuquerque); Anaheim items still unchanged (op_ana item-by-barcode 859261).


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
