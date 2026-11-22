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
