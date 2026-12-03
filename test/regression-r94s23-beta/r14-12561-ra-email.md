Target: https://appbeta.postscanmail.com/login
Type: R94 regression — PSM-12561 Registered Agent brand email (smoke TC-01/04/09/18)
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

## Cases to run (6)
- R-TC-01 (PSM-T38892) — [Mailbox][Functional] check that user should see the brand support email in the Registered Agent Email field
- R-TC-02 (PSM-T38893) — [Mailbox][Functional] check that user should not see the store contact email in the Email field when it differs from the brand support email
- R-TC-03 (PSM-T38894) — [Mailbox][Functional] check that user should see each store's own brand support email for addresses at stores of different brands
- R-TC-04 (PSM-T38895) — [Mailbox][Functional] check that user should see the store support email when the store has no brand store
- R-TC-09 (PSM-T38900) — [Mailbox][UI] check that user should see the Registered Agent name, physical address, phone, annual fees and renewal date unchanged
- R-TC-18 (PSM-T38909) — [Mailbox][API] check that the system should return brand_store.support_email when with_brand_store=1

## DATA
Same read-only accounts as the reference common facts (mailbox_user abdelrhman@, accounts 546789 / 116963 via Manager Remote Login). Re-check the store/brand emails in the DB first (they may have changed since 2026-12-01). NEVER click the Registered Agent row toggle (it has no confirm).


# Reference — story common facts (original run; data superseded by DATA above)
Common facts for every PSM-12561 spec (prepared/verified 2026-12-01 on beta, read-only DB) — included in each executor prompt; not a spec on its own.

- Story: PSM-12561 "Registered Agent – Display Brand Support Email Instead of Store Email in Web Mailbox" (Ready for Testing; dev mostafa ahmed, PSM-12563 Done). Zephyr TC-n = PSM-T(38891+n) (TC-01 = PSM-T38892 … TC-22 = PSM-T38913). Story cycle PSM-R9.
- Source of steps/expected results: `releases/R94/R94 S3/PSM-12561 - Registered Agent – Display Brand Support Email Instead of Store Email in Web Mailbox/02_Test-Cases/PSM-12561_cases.json` — read every TC you run there. Gap analysis + answers: `01_Gap-Analysis/PSM-12561_Gap-Analysis.md`.
- Rule: Registered Agent details → **Email** = support email of the store's **brand store** (`store.brand_store.support_email`); a store that is its own brand store shows its own support email. Everything else in the modal (Name, Physical Address, Phone, Annual Fees, Renewal Date, label, position, copy actions) is unchanged. Brand support email is mandatory (never empty).
- Tester decision 2026-12-01: beta has NO store without a brand store → the "no brand store" fallback cases (TC-04, TC-22) are checked on **self-brand stores** (store 6, 8 or 102): expected = that store's own support email.
- Beta data (DB, 2026-12-01):

| Store | Name | brand_instore_id | Store support_email | Brand support_email (expected in RA Email) |
|---|---|---|---|---|
| 6 | PostScan Mail | 6 (itself) | me84@softxpertdev.com | **me84@softxpertdev.com** |
| 1174 | Port & Parcel (RA "PSM Registered Agent Inc.2", HI) | 6 | me1174@softxpertdev.com | **me84@softxpertdev.com** |
| 574 | (brand 6 store) | 6 | me@softxpertdev.com | **me84@softxpertdev.com** |
| 8 | DEMO (RA "jack", Alexandria NC) | 8 (itself) | me@softxpertdev.com | **me@softxpertdev.com** |

- Accounts:
  - `mailbox_user` = **abdelrhman@softxpertdev.com** (account 600811, user 577211): RA on TWO addresses → store 6 mbx 32924 (uas 483765) and store **1174 mbx 3021** (uas 483766). Direct login. Multi-address account. No sub-users.
  - Account **546789** (store 8 DEMO, mbx 29641, ONE address; owner user 523839 "abdelrhman", admin sub-user 523841 "abdelrhman1", usernames have no domain). Direct API login fails (404 brand 6 / 500 brand 8) → use **Manager Remote Login**: https://managerbeta.postscanmail.com/ (helmy / 1234) → Customers → search 546789 (or open /dashboard/customers/546789) → green **Remote Login**.
  - Account **116963** (store 574 mbx 45, ONE active address, user "phil") — single-address account, only via Manager Remote Login.
  - Manager: `manager_super_admin` (helmy). Never touch other accounts or team accounts (mona/nada/Rafik).
- Mailbox navigation: https://appbeta.postscanmail.com/login → close the 2FA recommendation (Cancel) and "Share Your Feedback" (X) popups → **Settings** → **Registered Agent** → details (view) action on the address row → Registered Agent details modal. Record the exact UI path if it differs.
- Network: capture the requests the RA page sends (`user-alias-store-subscriptions…` / single-address details). Record whether they carry `with_brand_store=1` and whether the response holds `account_store_subscription.store.brand_store.support_email`. If the UI still shows the STORE email (e.g. me1174@ for store 1174), first check whether the fix is deployed (flag missing in the request = not deployed) and say so.
- API helper (never prints tokens): `MSYS_NO_PATHCONV=1 node tools/psm_op.js user:abdelrhman@softxpertdev.com GET '/user-alias-store-subscriptions?with_store=1&with_brand_store=1' > <SESSION_DIR>/logs/<name>.log`. Base https://ml-api-beta.maillabs.com/api/v2. No-token calls: plain `curl -s -w "%{http_code}"`. Read-only DB: `MSYS_NO_PATHCONV=1 node tools/pma.js "SELECT …"` (SELECT only). Keep API traffic light (rate limits). The list endpoint is paginated (20/page) and returns many rows — filter by `account_store_subscription.account_id = 600811` / instore_id; the endpoint returning rows of other accounts is KNOWN / by design (tester) — do not report it.
- Beta is slow/flaky (page loads up to 60 s, occasional 500 on /login): wait; retry once = infra.
- Every console error / failed network call is a defect, except known noise: 404 on item images, store logo/favicon, Zoho, HelpScout Beacon, WebSocket on logout. Screenshot every scenario (pass and fail). Record request/response + `errors[].uuid` + UTC time for every failure.
- Verdict per TC: PASS / FAIL / BLOCKED (reason). An expected result that does not fit the live behaviour/data → QUESTION, with what you observed.


# Reference — test/psm-12561/01-web-brand-email.md (procedure only; data superseded by DATA above)
Target: https://appbeta.postscanmail.com/login
Type: PSM-12561 — Web Mailbox: brand support email shown (multi-address account abdelrhman@), self-brand store, copy action
env: beta

Customer = `mailbox_user` (abdelrhman@softxpertdev.com, account 600811): RA on store 1174 (mbx 3021; store email me1174@, brand 6 email **me84@**) and store 6 (mbx 32924; self-brand, me84@).

## TC-01 (PSM-T38892) — Email = brand support email
Log in, Settings → Registered Agent, open details of the store **1174** address. Email must be **me84@softxpertdev.com** exactly. Capture the network request(s) + response (with_brand_store=1? brand_store.support_email?).

## TC-02 (PSM-T38893) — store contact email not shown
Same modal: **me1174@softxpertdev.com** must not appear anywhere in the modal.

## TC-05 (PSM-T38896) — store that is its own brand store
Open details of the store **6** address → Email = **me84@softxpertdev.com** (its own support email).

## TC-07 (PSM-T38898) — copy action copies the brand email
In the store 1174 details, click the copy icon next to Email → copied confirmation; paste into the Inbox search field (or read the clipboard via playwright) → **me84@softxpertdev.com**, not me1174@. Clear the search afterwards.

## TC-11 (PSM-T38902) — other RA actions unchanged
Copy icons of the other fields copy their own values; close (X / Close) and reopen the modal → same values, no console errors; other buttons on the Registered Agent page work as before (do NOT complete any purchase / subscription / cancellation).


# Reference — test/psm-12561/02-web-regression.md (procedure only; data superseded by DATA above)
Target: https://appbeta.postscanmail.com/login
Type: PSM-12561 — Web Mailbox: other RA fields unchanged, label/position, session expiry, responsive
env: beta

Customer = `mailbox_user` (abdelrhman@softxpertdev.com, account 600811), store 1174 address (mbx 3021). Expected Email = me84@softxpertdev.com.

## TC-09 (PSM-T38900) — Name, Physical Address, Phone, Annual Fees, Renewal Date unchanged
Open the store 1174 details. Compare with the data source: Name = "PSM Registered Agent Inc.2" and address from `instore_registered_agent` (instore_id 1174: address "test", city "test", state HI — query it with pma.js for the full row incl. zip/address_line2), Phone = store 1174 support phone (query `SELECT support_phone FROM instore WHERE id=1174`), Renewal Date vs `registered_agent_subscription.next_renewal_date` for uas 483766 (2026-11-25 13:21:13), Annual Fees as shown (record value + currency format). Any mismatch with the DB that is NOT the Email field → FAIL (or QUESTION if the mapping is unclear).

## TC-10 (PSM-T38901) — Email label and position unchanged
Record the field order in the modal; Email keeps the label "Email", the same position and the same styling as the other fields; the value is not cut/overlapping.

## TC-13 (PSM-T38904) — session expires before opening RA details
Log in, open Settings → Registered Agent, then remove `auth_token` from localStorage (and `auth_token_date`), click the details action → no RA data shown; API 401 and redirect to login.

## TC-14 (PSM-T38905) — tablet and mobile viewports
Resize to 768x1024, open the store 1174 details → modal fits, Email = me84@ readable; resize to 375x812 → no horizontal scroll, Email not truncated; tap the Email copy icon → me84@ copied. Screenshot both.


# Reference — test/psm-12561/03-remote-cross-brand.md (procedure only; data superseded by DATA above)
Target: https://managerbeta.postscanmail.com/
Type: PSM-12561 — Different brands, self-brand fallback, single-address path, admin sub-user (via Manager Remote Login)
env: beta

Manager = `manager_super_admin` (helmy). Remote Login opens the customer's Mailbox in a new tab (can stick on /login — retry once = infra).

## TC-03 (PSM-T38894) — each store shows its own brand's support email
A) Log in to the Mailbox as abdelrhman@softxpertdev.com (direct) → Settings → Registered Agent → store 1174 details → Email = **me84@softxpertdev.com** (brand 6).
B) Manager → Customers → account **546789** → Remote Login → Settings → Registered Agent → store 8 (DEMO, mbx 29641) details → Email = **me@softxpertdev.com** (brand 8 = itself).
The two brands give two different emails; neither shows a wrong brand's email.

## TC-04 (PSM-T38895) — fallback checked on a self-brand store (tester decision: no store without a brand exists on beta)
In the 546789 remote session (store 8, brand_instore_id 8): Email = store 8 support email **me@softxpertdev.com**, not empty, no error. Also confirm in the DB: `SELECT id, brand_instore_id, support_email FROM instore WHERE id IN (8,102)`.

## TC-06 (PSM-T38897) — single-address and multi-address paths show the brand email
A) Single-address: Manager → Customers → account **116963** (one address, store 574 mbx 45, store email me@) → Remote Login → Settings → Registered Agent → details → Email = **me84@softxpertdev.com** (brand 6), NOT me@. Record the request the page sends (single-address details request — with_brand_store=1?).
B) Multi-address: abdelrhman@ (two RA addresses) store 1174 details → me84@ (already seen in TC-03 A; record the list request).
If account 116963 turns out to have more than one active address in the UI, record it and use account 546789 as the single-address case instead.

## TC-12 (PSM-T38903) — admin sub-user sees the brand support email
Account 546789 has admin sub-user **abdelrhman1** (user 523841). In Manager open account 546789 → find the users / sub-users list → Remote Login as **abdelrhman1** if Manager offers a per-user remote login. Then Settings → Registered Agent → store 8 details → Email = me@softxpertdev.com (same as the owner sees). If Manager offers no way to sign in as the sub-user (only as the owner), mark BLOCKED "no way to sign in as the admin sub-user" — do NOT change any password.


# Reference — test/psm-12561/04-api.md (procedure only; data superseded by DATA above)
Target: https://ml-api-beta.maillabs.com/api/v2
Type: PSM-12561 — API: with_brand_store flag on GET /user-alias-store-subscriptions
env: beta

Customer = abdelrhman@softxpertdev.com (account 600811). Helper: `MSYS_NO_PATHCONV=1 node tools/psm_op.js user:abdelrhman@softxpertdev.com GET '<path>' > <SESSION_DIR>/logs/<name>.log`. The list is paginated; find this account's rows (account_store_subscription.account_id = 600811, instore_id 1174 and 6) — try adding the filter params the web app sends (capture them from the web: log in in the browser, open Settings → Registered Agent, read the request URL), otherwise page through. Record the exact query string the web app uses and reuse it.

## TC-18 (PSM-T38909) — with_brand_store=1 returns brand_store.support_email
GET with `with_store=1&with_brand_store=1` (+ the web app's filters) → 200, status 1; for the instore 1174 row: `account_store_subscription.store.brand_store` present, `brand_store.id` = 6, `brand_store.support_email` = **me84@softxpertdev.com**; `store.support_email` = me1174@.

## TC-19 (PSM-T38910) — no flag / flag 0 → brand_store omitted
Same request without with_brand_store → 200, no `brand_store` key in the store objects, `store.support_email` still present. Repeat with `with_brand_store=0` → no `brand_store`.

## TC-20 (PSM-T38911) — non-boolean flag → 422
`with_brand_store=abc` and `with_brand_store=5` → 422 with a validation error on with_brand_store (record message + uuid). `with_brand_store=1` → 200. Also record what `with_brand_store=true` returns.

## TC-21 (PSM-T38912) — no / invalid token → 401
`curl -s -w "%{http_code}" "https://ml-api-beta.maillabs.com/api/v2/user-alias-store-subscriptions?with_store=1&with_brand_store=1"` (no header) → 401 and no subscription/email data; same with `Authorization: Bearer invalid.token.value` → 401.

## TC-22 (PSM-T38913) — self-brand store row (tester decision: no store without a brand exists on beta)
In the with_brand_store=1 response, the instore **6** row: `brand_store.id` = 6 (itself) and `brand_store.support_email` = `store.support_email` = me84@softxpertdev.com. Confirm by DB that no store has brand_instore_id NULL/0: `SELECT COUNT(*) FROM instore WHERE brand_instore_id IS NULL OR brand_instore_id=0`.
