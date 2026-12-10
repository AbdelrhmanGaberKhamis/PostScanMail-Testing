Target: https://operatorstage.postscanmail.com/
Type: R94 STAGE — S3 smoke: PSM-12561 RA email, PSM-12791 print label, PSM-12773 next number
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

## Cases to run (5)
- R-TC-01 (PSM-T38936) — [Operator][Functional] check that operator should see the next available mailbox number in Your Address when Sequential is selected and Hide mailbox number is unchecked
- R-TC-02 (PSM-T38937) — [Operator][Functional] check that operator should see the lowest free number inside the range when there are gaps between assigned numbers
- R-TC-22 (PSM-T38958) — [Operator][Functional] check that operator should not see the mailbox number or its prefix in Your Address when Hide mailbox number is checked
- R-TC-25 (PSM-T38961) — [Operator][Functional] check that operator should see the Random display unchanged (a sample number with the configured Mailbox Length digits) when Random is selected
- R-TC-31 (PSM-T38967) — [Operator][API] check that the system should return the next available mailbox number for the operator's store in the settings response

## DATA
Read-only customers (any) + store 6 settings (restore baseline). No customer creation.

## Also run in this executor (other stories — report them with these ids)
- PSM-12791: R-12791-TC-01 (PSM-T38914) no printer icon beside the customer name; R-12791-TC-02 (PSM-T38915) Print Customer Label dialog not reachable; R-12791-TC-13 (PSM-T38926) "1. Label Mail Items" still on Upload Mail; R-12791-TC-14 (PSM-T38927) barcode label Print still starts (no DYMO here → "Please install a compatible DYMO printer." is the expected end). Use any Active / Closed Anaheim customer READ-ONLY (e.g. qa.r94pre.k2 before p2 changes it is not required — any customer page works).
- PSM-12561: R-12561-TC-01 (PSM-T38892) RA Email = brand support email; R-12561-TC-04 (PSM-T38895) self-brand store shows its own support email; R-12561-TC-09 (PSM-T38900) other RA fields unchanged; R-12561-TC-18 (PSM-T38909) API brand_store.support_email with with_brand_store=1. Find (DB, SELECT only) an ACTIVE stage customer with a Registered Agent on a store whose brand store is another store, and one on a self-brand store; open them READ-ONLY via Manager → Customers → Remote Login. If none exists, BLOCKED with the query you ran. NEVER click the RA row toggle.
- PSM-12773: you OWN store 6 Mailbox Settings during this run (operator_admin). Record the live baseline first (Random or Sequential, ranges, alias, Hide) and RESTORE it at the end. Derive expected next numbers from the live DB (account_instore_subscription.mailbox_number for instore 6 + released_mailbox_numbers) and the rule (lowest free from the first range's From; released numbers first; closed > ~6 months reused — accepted). TC-13 (new customer gets the number) is done by the orchestrator, not you.

# Reference — story common facts (original run; data superseded by DATA above)
Common facts for every PSM-12773 spec (prepared/verified 2026-12-01 ~15:30 UTC on beta) — included in each executor prompt; not a spec on its own.

- Story: PSM-12773 "Operator — Sequential Mailbox Number Display" (In Testing; dev mostafa ahmed, PSM-12775). Zephyr keys: TC-01..TC-20 = PSM-T(38935+n) (TC-01 = PSM-T38936 … TC-20 = PSM-T38955), TC-21..TC-38 = PSM-T(38936+n) (TC-21 = PSM-T38957 … TC-38 = PSM-T38974). Story cycle PSM-R11.
- Steps/expected per TC: `releases/R94/R94 S3/PSM-12773 - Operator — Sequential Mailbox Number Display/02_Test-Cases/PSM-12773_cases.json` — read every TC you run there. The cases were written with store-6 numbers from 2026-11-30 (next = 7); 7 was assigned on 2026-11-30, so the store-6 values in this spec (next = 8) REPLACE those in the JSON. Gap analysis + tester answers: `01_Gap-Analysis/PSM-12773_Gap-Analysis.md`.
- Rule (tester-confirmed, AC-G01): Your Address (Sequential, Hide unchecked) shows the LOWEST number, starting from the first range's From, that no subscription holds — free numbers inside the ranges first (ranges in ascending From order), then above the ranges; released and never-used numbers count as free; numbers of closed/deactivated subscriptions stay taken until released in Manager; manually set numbers are skipped. Several ranges, none assigned → lowest From. The number is revalidated after a successful Save (no reload), NOT while editing. "Hide mailbox number" removes alias prefix + number immediately on toggle (Sequential and Random). Random display unchanged (random sample with Mailbox Length digits).
- HYPOTHESIS to verify (do not report as FAIL — report as QUESTION with evidence): the backend seems to free numbers of accounts closed more than ~6 months ago (store 1146: 132 offered — its accounts closed ≤ 2026-05-26 — while 126/128/130, closed 2026-06..11, are skipped). This differs from the tester's "taken until released".
- What was deployed: Operator chunk 0.7ba6203b21063221.js. The page calls **GET https://ml-api-beta.maillabs.com/api/v2/stores/{storeId}/next-mailbox-number** → `{"status":1,"data":{"mailbox_number":N}}` on load (Sequential), on Random→Sequential toggle and after a successful Save. Error code 9500 STORE_MAILBOX_RANGES_NOT_FOUND → red toast "No mailbox ranges are saved for this store." Random uses a client-side random number of `mailbox_length` digits. Save = POST /stores/{id} (form-data `_method=PUT`, `is_mailbox_sequential`, `mailbox_ranges_from[]`, `mailbox_ranges_to[]`, `show_mailbox_number` 1=show/0=hide, `mailbox_address_alias_id`); success toast "Mailbox Settings Saved Successfully."; range errors "Invalid mailbox range." / "Mailbox range is overlapping.".
- Page: Operator → Settings (top menu) → Mailbox Settings = https://operatorbeta.postscanmail.com/settings/mailbox-settings . Sections: Mailbox Number (radios Random / Sequential; Sequential → "Please specify the range" From/To rows + "Add range"; Random → "Please specify number of digits"), Default Address Type (alias radios; "Your Address" block = CSS `.your-address`: line 1 "<street> [line2] <ALIAS> <n>", line 2 "<city>, <ST> <zip>"; alias text PMB→"PMB ", HASH→"# ", SUITE→"Ste ", UNIT→"Unit "; checkbox "Hide mailbox number"), Save button. After login close the 2FA recommendation (Cancel) and "Share Your Feedback" (X) popups. Beta is slow (loads up to 60 s); one retry = infra.
- Stores (each executor owns ONE store; never change another store's settings):
  - Store 6 "PostScan Mail" Anaheim — handle `operator_admin` (anaheim-admin@softxpertdev.com). Address "1950 W Corporate Way Anaheim 2" / "Anaheim, CA 92801". Baseline: Sequential, range 1–2, length 5, alias PMB (id 1), Hide unchecked (show_mailbox_number=1). next = 8. Held: 1–7 (5 = deactivated sub, status 6), 20, 29 & 30 (closed accounts 2020/2021, status 4), 32, 39, 54 … Free: 8–19, 21–28, 31, 33–38. Non-admin operator of store 6: `operator_role` (qa.psm12419.op@softxpertdev.com).
  - Store 1146 "PostScan Mail" Atlanta — handle `operator_atlanta` (atlanta-admin@softxpertdev.com). Address "3060 Mercer University Dr Ste 110" / "Atlanta, GA 30341". Baseline: Sequential, ranges 100–109 + 111–1000, length 4, alias # (HASH, id 2), **Hide CHECKED** (show_mailbox_number=0), customers may hide (enable flag 1). next = 132.
  - Store 920 "PostScan Mail" Albuquerque — handle `operator_albuquerque` (albuquerque-admin@softxpertdev.com). Address "102 Gold Ave SW" / "Albuquerque, NM 87102". Baseline: Sequential, ranges 10–99 + 103–999, length 4, alias PMB, Hide unchecked. next = 285. OWNED by the orchestrator's signup chain — read-only for executors.
  - If web login hangs (Albuquerque/Atlanta): get the token via API and put it in localStorage `auth_token` + `auth_token_date` (Date.now()), then reload.
- API helper (never prints tokens): `MSYS_NO_PATHCONV=1 MAX=4000 node tools/psm_op.js <operatorEmail> <METHOD> "<path>" ['<json body>'] > "<SESSION_DIR>/logs/<name>.log"` (base https://ml-api-beta.maillabs.com/api/v2). JSON body only — for the form-data Save use the UI, or curl with a token you obtain in a script that never echoes it.
- Read-only DB (beta): `node tools/pma.js "<SELECT …>"` (tables psm_beta_db.instore, instore_mailbox_number_ranges, account_instore_subscription(mailbox_number varchar, subscription_status, deactivated_at, account_id), account(account_status, closed_at), released_mailbox_numbers(mailbox_number, instore_id, released_by_id, released_from_id, reserved_by_id)). Long GROUP_CONCAT output is truncated — query row by row.
- Every console error / failed network call is a defect, except known noise: 404 on item images, store logo/favicon, Zoho, HelpScout Beacon, WebSocket on logout, "Route not found" on /operators/actions/me. Screenshot every TC (pass and fail), with the Your Address block visible. Record request/response + errors[].uuid + UTC time for every failure.
- NEVER create customers, never pay, never close accounts, never open accounts named Nada / Mona / Rafik / Amr / Mostafa or containing "team". RESTORE your store's baseline settings at the end (and verify via GET /stores/{id}?with_extra_details=1 + next-mailbox-number).
- Verdict per TC: PASS / FAIL (defect) / BLOCKED (reason) / QUESTION (expected looks wrong vs the rules — give what you observed).


# Reference — test/psm-12773/01-store6-range-matrix.md (procedure only; data superseded by DATA above)
Target: https://operatorbeta.postscanmail.com/
Type: PSM-12773 — store 6 next-available matrix (ranges, gaps, several ranges, full range, revalidation, closed, release)
env: beta

Login as operator_admin (store 6). You OWN store 6 settings during this run. Run the TCs IN THIS ORDER (stateful). For every check record: the Your Address text (`document.querySelector('.your-address').innerText`), the GET /stores/6/next-mailbox-number response seen in the network (or via psm_op.js), and a screenshot. UI value must equal the API value AND the expected value below.

## TC-07 (PSM-T38942) — full range → first free above, not highest + 1
Baseline range 1–2. Expected Your Address "1950 W Corporate Way Anaheim 2 PMB 8" (1–7 held). Not 1/2, not 20, not 747474748. DB-confirm held 1..8.

## TC-10 (PSM-T38945) — stable on reload
Reload 5× and navigate My Account → back to Mailbox Settings: always "PMB 8".

## TC-01 (PSM-T38936) — next available with Hide unchecked
Sequential, range From 20 To 25, Save → "Mailbox Settings Saved Successfully." → Your Address "PMB 21" (20 held). Reload → still 21.

## TC-02 (PSM-T38937) — lowest free in range with gaps
Range 1–10 → Save → "PMB 8". Range 18–22 → Save → "PMB 18".

## TC-03 (PSM-T38938) — none assigned → first number
Range 8–19 → Save → "PMB 8" (first number of the range; DB-confirm 8..19 unused).

## TC-04 (PSM-T38939) — several ranges, none assigned → lowest From
Range 1: 33–38, Add range → Range 2: 8–15 → Save → "PMB 8". Record the saved order of the ranges.

## TC-05 (PSM-T38940) — lower range full → first free of next range
Ranges 1–7 + 21–28 → Save → "PMB 21" (NOT 8, which is above the first range but outside all ranges).

## TC-17 (PSM-T38952) — revalidated after Save without reload
Start from range 1–2 (Save) → "PMB 8". Change to 21–28 → Save (no reload) → "PMB 21" without reload. Change to 31–35 → Save → "PMB 31". Record that the next-mailbox-number call fires after each Save.

## TC-18 (PSM-T38953) — unsaved edit does not change the number
Range 1–2 saved ("PMB 8"). Type From 21 To 28 WITHOUT saving → Your Address still "PMB 8" (no next-mailbox-number call). Reload (leave) → range back to 1–2, "PMB 8".

## TC-38 (PSM-T38974) — closed, not released number is not offered
DB: 29 and 30 = closed subscriptions (record account closed_at), not in released_mailbox_numbers. Range 29–35 → Save. Expected by tester rule "PMB 31". If it shows 29 or 30 → QUESTION (6-month hypothesis in 00-common), with the closed_at dates.

## TC-15 (PSM-T38950) — existing customers keep their numbers
Before: DB `SELECT id, mailbox_number FROM psm_beta_db.account_instore_subscription WHERE instore_id=6 AND mailbox_number IN ('3','4','6')`. Also Operator → Customers → search 3, 4, 6 (record names/numbers; read-only). Range 100–200 → Save. After: same DB query + Customers search → identical ids/numbers. Then range 1–2 → Save.

## TC-06 (PSM-T38941) — released unassigned number below the first gap wins
Range 1–2 ("PMB 8"). In a second browser session (or tab) log in to Manager as manager_super_admin (https://managerbeta.postscanmail.com/) → Stores → "PostScan Mail" (store id 6, Anaheim) → "Release Mailbox #" → enter 5 (deactivated sub 467298) → Release → expect "Mailbox numbers released successfully." (If Manager refuses — "might already be released or assigned to an active account" — record it, try 29 instead and adapt: then expected stays 8 because 8 < 29 → record as user example 2.) DB: released_mailbox_numbers row instore_id=6 mailbox_number=5. Back in Operator reload → expected "PMB 5". Also GET next-mailbox-number = 5.

## TC-08 (PSM-T38943) — free in-range number beats a released number
With 5 released: range 21–28 → Save → "PMB 21" (not 5). Then range 1–2 → Save → "PMB 5" again.

## Restore (mandatory)
Sequential, single range 1–2, alias PMB, Hide unchecked → Save. Verify GET /stores/6?with_extra_details=1 (ranges [1–2], show_mailbox_number 1, alias 1) and next-mailbox-number (5 if released, else 8). Report the final state.

## Extra checks (record, any failure = defect)
- Console errors / failed calls during Save and next-mailbox-number.
- The next-mailbox-number call is not sent when Random is selected.


# Reference — test/psm-12791/00-common.md (procedure only; data superseded by DATA above)
Common facts for every PSM-12791 spec (prepared/verified 2026-12-01 on beta) — included in each executor prompt; not a spec on its own.

- Story: PSM-12791 "Operator - Disable Print Customer Label" (Ready for Testing; dev Nada Rabea). Zephyr keys: TC-n = PSM-T(38913+n) (TC-01 = PSM-T38914 … TC-22 = PSM-T38935). Story cycle PSM-R10.
- Source of steps/expected: `releases/R94/R94 S3/PSM-12791 - Operator - Disable Print Customer Label/02_Test-Cases/PSM-12791_cases.json` — read every TC you run there (steps + expected). Gap analysis (answers): `01_Gap-Analysis/PSM-12791_Gap-Analysis.md`.
- Rules (story + tester answers 2026-11-30): the printer icon right of the customer name on Operator → Customers → customer details is removed, and the "Print Customer Label" dialog (customer name + mailbox, Print/Cancel) and its DYMO print are no longer reachable — permanently, every store, every Operator role. Mail → Upload Mail "1. Label Mail Items" (barcode label + Print, same DYMO service) is OUT of scope and must keep working unchanged. Operator web only.
- BEFORE the change (baseline 2026-11-30): header `<img class="printer" src="assets/img/printing.png">` next to the name; click → modal "Print Customer Label". After deploy (2026-12-01) main bundle = main.c071721f3f5694fe.js; printing.png no longer referenced.
- Operator URL https://operatorbeta.postscanmail.com/ (Customers list /customers, details /customers/<account_number>, Upload Mail /upload-mail). After login close the 2FA recommendation (Cancel) and "Share Your Feedback" (X) popups. Beta is slow (page loads up to 60 s): wait; one retry = infra.
- Accounts (password = defaults.password; handles in environments/beta.json):
  - `operator_admin` = anaheim-admin@softxpertdev.com (Anaheim store, service site 101).
  - `operator_role` = qa.psm12419.op@softxpertdev.com — Anaheim (site 101) operator with the Operator (non-admin) role.
  - `operator_albuquerque` = albuquerque-admin@softxpertdev.com (site 1022; web login may hang → put the API token in localStorage `auth_token` + `auth_token_date`).
- Customers (Anaheim, QA-owned — READ-ONLY, change nothing):
  - Active Individual: QA Single12734 — account # 236217, mailbox 25533 → /customers/236217
  - Closed: QA Close12734 — 159797, mailbox 41922 → /customers/159797
  - Invited: QA A6PSM12534 — 160892, mailbox 14913 → /customers/160892 (record the Status shown)
  - Business: Abdelrhman Is1 Testing1 (business "aa") — 900386, mailbox 19172 → /customers/900386
  - Albuquerque-only customer (NOT in Anaheim): Abdelrhman Storage — 161469 (GET /service-sites/101/accounts?filter_account_number=161469 as Anaheim returns empty data).
  - NEVER open/use accounts named Nada / Mona / Rafik / Amr / Mostafa or containing "team".
- API helper (never prints tokens): `MSYS_NO_PATHCONV=1 node tools/psm_op.js <operatorEmail> GET "<path>" > <SESSION_DIR>/logs/<name>.log`; base https://ml-api-beta.maillabs.com/api/v2. Customer details request used by the page: GET /service-sites/101/accounts?filter_account_number=<n>&page=1&with_latest_account_store_subscription=1&with_plan=1
- Every console error / failed network call is a defect, except known noise: 404 on item images, store logo/favicon, Zoho, HelpScout Beacon, WebSocket on logout, "Route not found" on /operators/actions/me. Screenshot every TC (pass and fail). Record request/response + errors[].uuid + UTC time for every failure.
- Do NOT click Close Account, do NOT change the mailbox number, do NOT add a recipient (open the dialog and cancel only). No DYMO printer on this PC.
- Verdict per TC: PASS / FAIL (defect) / BLOCKED (reason). A TC whose expected result looks wrong vs the rules → QUESTION, with what you observed.


# Reference — test/psm-12561/00-common.md (procedure only; data superseded by DATA above)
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
