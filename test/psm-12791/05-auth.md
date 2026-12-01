Target: https://operatorbeta.postscanmail.com/
Type: PSM-12791 — non-admin operator, logged-out access, other-store customer
env: beta

Read each TC's steps/expected in PSM-12791_cases.json. Read-only.

## TC-18 (PSM-T38931) — non-admin operator
Login as operator_role (qa.psm12419.op@softxpertdev.com). Customers → search 25533 → /customers/236217 (if the role cannot open Customers, record what it sees). No printer icon; page text has no "Print Customer Label".

## TC-19 (PSM-T38932) — logged-out operator opens the customer URL
Login operator_admin → /customers/236217 → Logout (user menu) → paste /customers/236217 → login page shown, details not shown; record any API call status (401 or none expected). Log in again → details or home, no icon.

## TC-20 (PSM-T38933) — customer of another store
Login operator_admin → open /customers/161469 (Albuquerque-only customer "Abdelrhman Storage"). Expected: details not displayed (empty / not found / redirect), no name, no icon. Record the account request (GET /service-sites/101/accounts?filter_account_number=161469 …) status + body (empty data expected) and what the page shows (screenshot). A page showing the Albuquerque customer's data = FAIL.
