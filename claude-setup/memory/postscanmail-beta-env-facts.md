---
name: postscanmail-beta-env-facts
description: "Verified PostScanMail beta facts — correct Operator host, where Integrations lives, test accounts, Figma token handling"
metadata:
  node_type: memory
  type: project
  originSessionId: 1f91554f-5dfb-4213-92ef-ce1f2cfd07be
  modified: 2026-11-18T20:56:27.642Z
---

Verified on 2026-10-14 while testing PSM-12352:
- **Operator host:** the Operator portal is **https://operatorbeta.postscanmail.com/** (no hyphen). CLAUDE.md was corrected to operatorbeta on 2026-10-14 (it had `operator-beta`, which times out). `environments/beta.json` is correct.
- **Integrations location:** in the Mailbox, Integrations is not a top-level menu item. Go to SETTINGS → scroll the settings menu → "Integrations" group, which contains Developer API and Zapier. Zapier is at `/settings/integrations/zapier`. `/settings/integrations` is Not Found for every role.
- **Test accounts** (handles in `environments/beta.json`):
  - `account_owner` = tj@softxpertdev.com (customer "Freedom Insurance Svcs", Mailbox 22850, account 377)
  - `admin_user` = mollylgreene@
  - `sub_user` = support@ (Regular Sub-user)
  - `operator_admin` = anaheim-admin@
  - `manager_super_admin` = helmy
- **Remote login:**
  - Operator: Customers → search → "Remote Login" icon in the row.
  - Manager: Customers → open customer → green "Remote Login".
  - Both are flaky: the new tab can stick on /login (bug D1).
- **Zapier-connected test account:** abdelrhman@softxpertdev.com (`mailbox_user`, account 600811, user 577211) is already connected to Zapier, with 26 Zaps (5 active, 21 disabled). Use it for connected-state cases (tj@ is connected too since 2026-10-14, see below). The Details page is `/settings/integrations/zapier/{userId}`. The status filter is a `<select>` (default Active), and Zap rows are not an HTML table.
- **tj@'s account 377 changed on 2026-10-14 ~16:00 UTC:** it is now connected to Zapier. Zapier users: testing zapier testingmore@ (user 776684, 1 Zap), Molly Greene (155852, 2 Zaps), tj@ (465, 1 Zap); totals 4 / 3 connections / 3 active / 1 disabled. Also in the account: connectwithno@ (connection with no Zaps), testingmore1@ (mailbox Active = No), support@ (Regular, no connection). PSM-12352 "initial state" cases can no longer use tj@; use an unconnected account instead.
- **More accounts (password 12345678, handles in environments/beta.json):** suspended_owner guyst.victor@softxpertdev.com, closed_owner sp_ashworth@softxpert.com.
- **Developer dashboard:** https://ml-api-beta.maillabs.com/developer-dashboard (handle `dev_dashboard`, admin / 1234). The user checks Zap usage via "details" on the automation-trigger logs page: https://ml-api-beta.maillabs.com/developer-dashboard/logs/automation-triggers Displayed times follow each account's time zone.
- **Figma design:** the connected-state design is in section "Screens > Zapier" (9053:117079). The Figma API rate-limits (429); don't loop on it.
- **Login popups:** after login, a 2FA recommendation popup (click Cancel) and a "Share Your Feedback" popup (close with X) can block the menu.
- **Figma token:** the user tends to paste the Figma token into `config/project.json` `figma.token.envSecret`. It belongs in `.env` as `FIGMA_TOKEN`; move it without printing it. It needs the `file_content:read` scope. Frame 9034:112265 = "Zapier".
- **Console noise:** 404s on store logo/favicon, item images, Zoho, HelpScout Beacon. Logged as bug D9.

**How to apply:** use these facts in specs and executor prompts so runs don't rediscover them. Related: [[after-every-execution]].

**API (2026-10-19):** base https://ml-api-beta.maillabs.com/api/v2. Log in with POST /users/actions/auth `{username,password,rememberMe,brand_id:6,recaptcha_token:null}` → data.token (Bearer). `node integration/psm_tokens.js [KEY]` stores PSM_TOKEN_OWNER/NOTELIG/SUSPENDED/ADMIN/SUBUSER/INVALID in .env without printing them. Per-identity catalogs live in integration/psm/psm_<identity>_api.json. The web app keeps the token in localStorage auth_token. The closed account sp_ashworth@ cannot log in ("User not found").
**Accounts:** the Admin sub-user of tj@ (377) is testingmore@ (also connectwithno@). mollylgreene@ is a regular sub-user (beta.json fixed). abdelrhman@ = account 600811 (user 577211); guyst.victor@ = 596879 (suspended).
**PSM-12088 intended behavior (user):** new sub-users are created inactive (active 0). Operators have no Manage Mailboxes in remote sessions (by design). An API rejection for a not-eligible account must be 403 + "Sorry, the account is not eligible to add a new mailbox at this time." Keep test users; don't delete them.
**Remote-login tokens:** Manager and Operator remote sessions get a customer JWT issued by /users/{id}/actions/generate-token. The claim `original_provider` is "admins" for Manager and "operators" for Operator, so decode the payload to prove which portal issued it. Rule (user): Managers can add mailboxes in a remote session, Operators cannot.
**Out of scope / known (user, PSM-12088):**
- generic 403 "Unauthorized access" for not-eligible accounts (accepted)
- invalid token → 404
- duplicate email → 403
- HTML in mailbox names (logged before)
**PSM-12097 USD for Canadian stores (user, 2026-10-19/20):**
- **Canadian store:** a store is Canadian only if its Country in Manager is "Canada" (Edit Store https://managerbeta.postscanmail.com/dashboard/stores-list/<id>/edit → address panel).
  - Canada: Toronto 1533, Vancouver 668 / 1595, Montreal 867, Beavership 1299.
  - abdelrhman@'s "Canada, 21320" (store 24181 "test") is Brunei Darussalam, so it is NOT Canadian.
- **Expected display:** format "$10.00 USD", totals only, the story's screens only. The on-screen Billing Statements page and mixed multi-store statements are out of scope.
- **Registration on beta:** "Sign Up" goes to production. Use https://appbeta.postscanmail.com/registration?store=<id>&address=<id>&plan=<id> (Toronto: store=1533&address=2621&plan=20565).
- **Test card:** 4111 1111 1111 1111.
- **Test account:** qa.psm12097.reg1@softxpertdev.com (account 809453, Toronto).
- **PDFs:** read with `pdftotext -layout`.

**Learned on PSM-12419 (2026-11-02):**
- Operator API login: POST /operators/actions/auth {email,password,rememberMe} → data = token string. complete-assign needs a prior POST /operations/actions/lock (else 403 code 91) and `carrier_ids` (barcodes only on barcode sites). users-aliases per_page max 20.
- The item popup "Mail ID" shows the barcode, not item.id.
- Operators have only roles (Admin / Operator); Add Operator has no password field and no screen sets one (invite/reset by email only) — operator-role logins are not testable without an inbox. Existing operator passwords are unknown; wrong password → HTTP 500 (D40).
- No Manager/Operator action sets account status 3 (Payment Issue); none exists at store 101.
- Developer dashboard (admin/1234) Logs > Email and Logs > Queued Events prove whether emails/push events were sent (used for TC-31/32).
- Zephyr has no environment named "beta": run `zephyr.js results` without --environment.
- Deleting account info (Closed & Deleted) is blocked by the permission classifier as irreversible: ask the user first.
- **Closed vs store-level closure (user rule, PSM-12419):** every store subscription is an account_instore_subscription; one store's subscription can be deactivated/unsubscribed while the account stays Active. "Closed account" means the whole account is closed = ALL its account_instore_subscriptions closed. Recipients of an Active account whose store-101 subscription is closed are hidden from Upload By Customer / Assign (expected).
- **Operator passwords (user):** set them in Manager → Customers → search → change password.

**Other-store operators on beta (found 2026-11-05, PSM-12437 TC-33):** store 1022 (instore 920 "PostScan Mail") operators albuquerque-admin@softxpertdev.com and 920-PostScanMail@softxpertdev.com, store 1248 (instore 1146) atlanta-admin@ / 1146-PostScanMail@ — they already log in with the beta default password 12345678 (POST /operators/actions/auth), no Manager password change needed. List them via DB: `operator` table (email, service_site_id, deleted_at). Multi-store closed account 178 (101 mailbox 13973, 1022 mailbox 91 "stephen ashworth" alias 272 / user 228, 1248 mailbox 175). Use them to seed items at another store (lock + complete-assign as that operator).

**Push notifications (2026-11-10, user):** sent/not-sent push notifications can be checked from our dashboard (no real iOS/Android device needed), e.g. PSM-12552 "AI Summary Ready". Size push-notification stories without device time.

**Closure setup facts (verified 2026-11-10, PSM-12534):**
- Operator close mode = `instore_extra_settings` app_settings_id **70** `operator_can_close_account_store_subscription`: "1" = direct close, other/0/missing row = close request (Manager confirms from the customer profile). Rows = 1 for instores 6 (Anaheim, site 101), 920, 1269. Operator web reads the brand store's row (`GET brands/6/extra-settings`). Close endpoint: `POST accounts/{id}/account-store-subscriptions/actions/close {account_store_subscription_ids, close_account_store_subscription_reason}`; requests table `account_instore_subscription_close_request`.
- Self-registration at Anaheim fails (POST /stores/6/crm/leads → 503 code 392, Zoho CRM). Workaround: create the customer in Manager → Remote Login → finish the registration payment step (test card 4111…, 12/2030, CVV 123) → `accounts/{id}/actions/activate`. Its password isn't 12345678; act as the customer with the remote-login token.
- Form 1583 blocks requests ("Consent form is required", code 123): Manager → customer → **USPS Form 1583** tab → 1583 Form Status = Accepted.
- Mailbox API: scan `POST items/actions/open {ids}`, shred/recycle `POST items/actions/shred|recycle {ids,ddc:0}`, ship `POST items/actions/ship {destination_id,is_insured:0,method_id,ddc:0,is_documents_only:0,ids}` (destination: `POST users/{uid}/shipment-destinations` needs first_name + shipment_destination_phone; methods `GET items/actions/shipment-methods?ids[]=&destination_id=&is_insured=0`).
- Git Bash rewrites API paths like `/operations/...` → set `MSYS_NO_PATHCONV=1` before node scripts that take a path argument.
- Test account **814090** (abdelrhman.gaber+222888@softxpertdev.com, mailbox 16680, Anaheim) — closed by the PSM-12534 Q1 check on 2026-11-10.

**Learned on PSM-12734 (2026-11-11):**
- Beta registration works headless with playwright-cli: https://appbeta.postscanmail.com/registration?store=6&address=1004&plan=9371 (Anaheim). "Add More Addresses" adds a 2nd store in the same signup (address radios are hidden inputs: click `.store-address-container input` via eval). Test card 4111…, CA 92801 billing. A 2nd playwright-cli session can hang on "Please Wait…"; reuse one session and swap `localStorage.auth_token` (token from POST /users/actions/auth) to switch customers.
- Accounts (pw 12345678): qa.psm12734.single@ = account 814091 (Anaheim mbx 25533, sub 467218); qa.psm12734.multi@ = 814092 (Anaheim mbx 27199 sub 467219 + Cleveland OH 44113 mbx 537 sub 467220, store 1442).
- Customer deactivates an address: Settings → Manage Addresses (/settings/addresses) → "Deactivate this address" (auto-submits Discard for its items). Not offered for a single-address account.
- Operator "Close Account" on a profile closes only that store's subscription (status 5) for multi-store accounts; for a single-store account the whole account closes (login blocked). The Operator app has no reopen; Manager has "Reopen Account" (closed accounts only). Per-store reactivation = Customer re-adds the address → the SAME subscription id and mailbox number come back.
- PSM-12734 data (2026-11-12): multi account now Store A = Albuquerque (instore 920, site 1022, mbx 15) + Store B = Anaheim (customer-deactivated, subscription_status 6; Operator close = 5). Bulk Upload at a site → pending (status 57) items → lock + complete-assign via API (`tools/psm12734_data.js`). Alias search: `GET /service-sites/{site}/users-aliases?per_page=20&search=<name or mailbox>`. albuquerque-admin@ web login doesn't proceed → inject API token into Operator `localStorage.auth_token` + `auth_token_date`. Data file: 02_Test-Cases/PSM-12734_test-data.md.

**Data tools (2026-11-12, PSM-12534) — all in tools/:** `psm_register.js` (headless signup incl. 2nd store via EXTRA_STATE/EXTRA_CITY, DEMO facility checkbox + US-citizen question; CRM leads now 200), `psm_bulk_upload.js` (Operator → Upload New Mail → POST /service-sites/{site}/items/actions/upload), `psm_assign.js` (alias search + lock + complete-assign), `psm_op.js` (operator or `user:<email>` API calls, cached token), `psm_mgr.js accept1583 <acct,...>` (Manager 1583 = Accepted → PUT /user-alias-store-subscriptions/{id} {consent_form_status:"2"}; admin API login POST /admins/actions/auth {username,password}), `pma.js "<SQL>"` (read-only DB; user table key = user_code_num; link user→subscription via user_instore_subscription). Registration URL params: store=<instore>&address=<address id>&plan=<plan id> — Anaheim 6/1004/9371, Atlanta 1146/2235/17297, Albuquerque address 2009, DEMO 8/1068/9717. Operation ids: 8 Scan (pending 1), 9 Shred (13), 10 Recycle/Discard (9), 5 Ship (17), 27 assign. Request-mode (setting 70 unset) store with a working operator: Atlanta (atlanta-admin@). Anaheim Operator-role login: qa.psm12419.op@ (works with default pw). PSM-12534 data: releases/R94/R94 S2/PSM-12534 …/02_Test-Cases/PSM-12534_test-data.md.

**From the secondary PC (2026-11-18, PSM-12725):**
- account_status codes: 1 Active, 2 Suspended, 0 Closed (users deleted, login → 404 "User not found"), -1 Invited (can log in). No Payment Issue code on beta.
- subscription_status codes: 1 Active, 2 Suspended, 0 Closed, 4 Transferred, 5 Deactivated, 6 Unsubscribed.
- "notelig" role = Invited account qa.invited.beta@softxpertdev.com (account 814118, created in Manager, no billing).
- Store 6 operator passwords reset to 12345678 (except helmy@). Operator emails can repeat across stores: helmy@softxpertdev.com has records on stores 6, 522, 1487 and logs in via record 2927 (Store 522). When an operator login fails after a reset, query `operator` by email (id, service_site_id, deleted_at) and map service_site_id via `instore.main_service_site_id`.
- PSM-12725 data: account 814109 Store 6 unsubscribed 14:21:46 and resubscribed 14:57:43 UTC (Standard, plan 7663); one approved all-accounts Renew Storage run at 12:23:56 UTC.

**Close mode is BRAND-level (user confirmed 2026-11-12, PSM-12534):** the Operator close mode comes from setting 70 of the store's BRAND (`instore.brand_instore_id`). All 1,145 PostScan Mail stores use brand 6 (setting 1), so they close directly; Atlanta/Albuquerque are NOT request mode. The only active request-mode store is DEMO (instore 8, brand 8, site 111, also the manual-shipment store). Operator: abdelrahman.gaber@softxpertdev.com (id 5886).

**PSM-12734 run facts (2026-11-25):** covered-item dialogs are client-side in the Mailbox. Endpoints: favorite PATCH /items/actions/mark|unmark {ids}; move POST /items/actions/move?user_folder_id=&ids[]= (query, empty body); pickup POST /items/actions/pickup {ids}; cancel-pickup; return {ids,comment}; transfer {ids,to_user_id}; PATCH mark-for-consolidation; API-key calls: /api/account-docs/v2/addresses/{address_id}/items/actions/open {"mail_ids":["<barcode>"]} with x-api-key. Manager reopen API: POST /accounts/{id}/actions/reopen-account {} (admin token). Customer address deactivate API: POST /accounts/{id}/account-store-subscriptions/{sub}/actions/deactivate. Packages can't be created via complete-assign (always Envelope). Operator remote login is per store: a Closed row → icon "Unavailable"; another store's operator sees only its own store's items. playwright-cli run-code listeners can kill the session — don't use. Reserved pending ops get consumed by other testers fast: re-check right before assigning. Accounts: qa.psm12734.opclose@ 814127, qa.psm12734.close@ 814126 (CLOSED 2026-11-25).

**Shipping / stores (2026-11-26):** Forward = `POST /items/actions/ship {"destination_id","is_insured":0,"method_id","ddc":0,"insurance":0,"is_documents_only":0,"ids"}` (method_id required; 106 = USPS First Class); opening the Forward wizard first sends `PATCH /items/actions/mark-for-consolidation`. Shipping address = `POST /users/{uid}/shipment-destinations`. Manual-label store for tests: **1174 Port & Parcel**, Enterprise AL 36330 (site 1276, no 1583, multi-address OK); Anaheim/Albuquerque cannot switch to Manual Labels (403 code 186 pending shipments). Operator session for any store without its password: Manager → Store List → store → **Remote Login** (tools: scratchpad mgr_store_rl.js; psm_bulk_upload.js accepts OP_TOKEN_FILE). Never try the shared password on other people's operator accounts (blocked). Store 1583 option: Operator → Settings → Advanced Settings.

**2026-12-01 (PSM-12791):** Operator Upload Mail is at /mail/upload-mail (not /upload-mail). Its "1. Label Mail Items" barcode section shows only when service_site.is_barcode_enabled = 1 (DB table `service_site`); the user turned it ON for Anaheim site 101 on 2026-12-01 (1022 Albuquerque and 1248 Atlanta are 0). The Operator has no store switcher (user menu = Log out only). Zephyr `results --environment beta` fails (422 "Environment with name beta does not exist") — run results without --environment. Invited Anaheim customer for read-only checks: Noha A (mailbox 24414, /customers/223540, user-approved for viewing only).
