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
