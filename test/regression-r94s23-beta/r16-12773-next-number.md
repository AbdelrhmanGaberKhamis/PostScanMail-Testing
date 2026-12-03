Target: https://operatorbeta.postscanmail.com/
Type: R94 regression — PSM-12773 next available mailbox number, stores 6 + 1146 (smoke TC-01/02/22/25/31)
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

## Cases to run (17)
- R-TC-07 (PSM-T38942) — [Operator][Functional] check that operator should see the first free number after a full range instead of the highest assigned number + 1
- R-TC-01 (PSM-T38936) — [Operator][Functional] check that operator should see the next available mailbox number in Your Address when Sequential is selected and Hide mailbox number is unchecked
- R-TC-02 (PSM-T38937) — [Operator][Functional] check that operator should see the lowest free number inside the range when there are gaps between assigned numbers
- R-TC-03 (PSM-T38938) — [Operator][Functional] check that operator should see the first number of the range when no number in the range is assigned
- R-TC-04 (PSM-T38939) — [Operator][Functional] check that operator should see the lowest From value when several ranges exist and none of their numbers is assigned
- R-TC-05 (PSM-T38940) — [Operator][Functional] check that operator should see the first free number of the next range in ascending order when the lower range is full
- R-TC-06 (PSM-T38941) — [Operator][Functional] check that operator should see a released, unassigned mailbox number when every number in the range is assigned and all numbers up to it are held
- R-TC-08 (PSM-T38943) — [Operator][Functional] check that operator should see the lowest free in-range number, not a released number, when both exist
- R-TC-15 (PSM-T38950) — [Operator][Functional] check that the system should keep existing customers' mailbox numbers unchanged after the range is changed and saved
- R-TC-17 (PSM-T38952) — [Operator][Functional] check that operator should see the revalidated next available number after changing the range and clicking Save, without reloading the page
- R-TC-19 (PSM-T38954) — [Operator][Functional] check that operator should see the next available number after switching from Random to Sequential and saving
- R-TC-22 (PSM-T38958) — [Operator][Functional] check that operator should not see the mailbox number or its prefix in Your Address when Hide mailbox number is checked
- R-TC-25 (PSM-T38961) — [Operator][Functional] check that operator should see the Random display unchanged (a sample number with the configured Mailbox Length digits) when Random is selected
- R-TC-29 (PSM-T38965) — [Operator][Authentication] check that the system should redirect to the login page when Mailbox Settings is opened without a session
- R-TC-31 (PSM-T38967) — [Operator][API] check that the system should return the next available mailbox number for the operator's store in the settings response
- R-TC-34 (PSM-T38970) — [Operator][API] check that the system should return 401 when the store settings API is called without a token
- R-TC-35 (PSM-T38971) — [Operator][API] check that the system should return 403 when an operator requests another store's settings

## DATA
You OWN the Mailbox Settings of store 6 (operator_admin) and store 1146 (operator_atlanta) during this run — do store 6 first, then store 1146; RESTORE each store's baseline at the end and verify it (GET /stores/{id}?with_extra_details=1 + GET /stores/{id}/next-mailbox-number).
**The numbers in the reference files are OUTDATED**: on 2026-12-02 the orchestrator created ~35 regression customers, so store 6 now holds mailbox numbers 10–37 (Sequential range 1–2 baseline) and store 1146 holds 132 and 147. FIRST record the live baseline of both stores (settings + next number) and query the DB for the held numbers (account_instore_subscription.mailbox_number per instore_id, plus released_mailbox_numbers), then derive every expected value from the RULE in the common facts (lowest free number from the first range's From; free in-range numbers first, then above the ranges; numbers of closed/deactivated subscriptions stay taken unless released / closed > ~6 months — accepted behaviour). Choose test ranges that create the needed situation (gaps, full range, several ranges) from the LIVE held numbers, and write the derivation in your report.
TC-13 / TC-14 (customer registration) are run by the orchestrator, not by you. Never create customers.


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


# Reference — test/psm-12773/02-store1146-hide-random-api.md (procedure only; data superseded by DATA above)
Target: https://operatorbeta.postscanmail.com/
Type: PSM-12773 — store 1146: Hide mailbox number, alias prefixes, Random (unchanged), Random→Sequential, invalid/overlapping ranges, API next/revalidation/no-reservation
env: beta

Login as operator_atlanta (store 1146; token-in-localStorage fallback if login hangs). You OWN store 1146 settings during this run. Baseline: Sequential 100–109 + 111–1000, length 4, alias #, **Hide CHECKED**. next = 132 now (expected number = GET /stores/1146/next-mailbox-number at that moment; it must also follow the rule — note the 6-month hypothesis in 00-common: 126/128/130 skipped → record as QUESTION, not FAIL). In the JSON cases the address/alias/numbers are store 6's — use store 1146's: "3060 Mercer University Dr Ste 110 <ALIAS> <n>" / "Atlanta, GA 30341". Run in this order.

## TC-22 (PSM-T38958) — Hide checked → no prefix, no number
On load (Hide checked): Your Address has no "# " and no number. Uncheck → "… Ste 110 # 132" appears immediately; check again → both gone immediately (no Save). Inspect `.your-address` text.

## TC-23 (PSM-T38959) — unchecking shows prefix + next available again
Uncheck Hide → "# 132" (the next available, not a random value). Toggle 3× → always 132.

## TC-24 (PSM-T38960) — hidden after Save + reload
Set Hide UNCHECKED → Save → reload → number shown, GET /stores/1146?with_extra_details=1 show_mailbox_number=1. Then Hide CHECKED → Save → reload → still hidden; API show_mailbox_number=0.

## TC-11 (PSM-T38946) — alias prefixes
Hide unchecked. Select each Default Address Type alias available (PMB, #, Suite, Unit — record which radios exist) and Save each: "PMB 132", "# 132", "Ste 132", "Unit 132". End with # selected.

## TC-25 (PSM-T38961) — Random display unchanged
Select Random, digits 4 → Save → Your Address "… # <n>" n has exactly 4 digits; reload 3× (value may change). No next-mailbox-number call while Random.

## TC-26 (PSM-T38962) — Random + Hide checked
Random (4) → check Hide → no prefix/number.

## TC-19 (PSM-T38954) — Random → Sequential after Save
From Random: select Sequential, ranges 100–109 + 111–1000 → Save → Your Address "# 132" (API next called after toggle and after Save). Record what shows right after toggling (before Save).

## TC-20 (PSM-T38955) — From > To
Range row 1 From 300 To 200 → "Invalid mailbox range." under the row; Save does nothing (no success, or disabled); Your Address unchanged; reload → ranges unchanged.

## TC-21 (PSM-T38957) — overlapping ranges
Rows 100–109 and 105–120 → "Mailbox range is overlapping."; Save does nothing; reload → unchanged.

## TC-31 (PSM-T38967) — API returns next available
GET /stores/1146/next-mailbox-number (operator_atlanta) → 200 {"status":1,"data":{"mailbox_number":132}}; verify with DB which numbers 100..140 are held (status, account closed_at) and explain 132 vs the tester rule (QUESTION if it differs).

## TC-32 (PSM-T38968) — revalidated after ranges updated
Via UI (Save) set ranges 2000–2010 (DB-check 2000..2010 unused first; pick another unused block if not) → API next = 2000 and UI shows "# 2000". Two ranges 3000–3005 + 2000–2010 (entered higher first) → next = 2000. Overlap via UI rejected (TC-21). Restore 100–109 + 111–1000 → next 132.

## TC-33 (PSM-T38969) — reading does not reserve anything
Call next-mailbox-number 5× → same value each time. DB before/after: `SELECT COUNT(*) FROM psm_beta_db.released_mailbox_numbers WHERE instore_id=1146`, ranges of 1146, subscription count of 1146 → unchanged.

## Restore (mandatory)
Sequential, ranges 100–109 + 111–1000, alias #, Hide CHECKED → Save; verify API (show_mailbox_number 0, alias 2, ranges) and next = 132.


# Reference — test/psm-12773/03-readonly-ui-auth-responsive.md (procedure only; data superseded by DATA above)
Target: https://operatorbeta.postscanmail.com/
Type: PSM-12773 — read-only: store isolation, non-admin operator, logged-out / expired session, tablet + mobile widths
env: beta

READ-ONLY: never click Save. Other executors are changing store 6 and 1146 settings right now, so the expected number is the value GET /stores/{id}/next-mailbox-number returns at that same moment (call it right before/after reading the UI; both must match). Store 6 baseline next = 8 (may be 21/31/5… during the other run — that is fine).

## TC-12 (PSM-T38947) — each operator sees only their own store's number
operator_admin → Mailbox Settings → record Your Address (Anaheim) + API next for store 6. Then (new session) operator_albuquerque → Mailbox Settings → Albuquerque address + store 920 API next (≈285, the orchestrator is registering customers there so it may grow). The numbers come from each store's own endpoint (check the network call URL contains /stores/6/ vs /stores/920/). Store-6 token calling /stores/920/next-mailbox-number → 403 (record body + uuid).

## TC-28 (PSM-T38964) — non-admin operator
Login operator_role (qa.psm12419.op@softxpertdev.com, store 6, Operator role). Settings → Mailbox Settings: record whether it opens, read-only or hidden. If it opens: Your Address = store-6 API next at that moment. Do NOT Save.

## TC-29 (PSM-T38965) — no session
New private session: open https://operatorbeta.postscanmail.com/settings/mailbox-settings → login page, no Your Address. Record calls (401 or none). Log in as operator_admin → Mailbox Settings shows the number.

## TC-30 (PSM-T38966) — expired session
Logged in on Mailbox Settings → set localStorage auth_token to "expired" → reload → login page (GET /operators/actions/me 401). Log in again → page works.

## TC-36 (PSM-T38972) — tablet 768 px
Viewport 768×1024, operator_admin, Mailbox Settings: no horizontal scroll (`document.documentElement.scrollWidth <= innerWidth`), Your Address fully visible (not clipped). Screenshot.

## TC-37 (PSM-T38973) — mobile 375 px
Viewport 375×812: radios + range fields reachable, Your Address readable; toggle Hide mailbox number (do NOT Save) → prefix+number disappear and come back; then reload to discard. Screenshot both states.


# Reference — test/psm-12773/04-api-negative.md (procedure only; data superseded by DATA above)
Target: (API only)
Type: PSM-12773 — next-mailbox-number + store settings API: auth, authorization, validation
env: beta

API only (no browser). Use tools/psm_op.js (operator or `user:<email>` tokens) and node fetch scripts you write in SESSION_DIR (never echo tokens). Log every request/response to SESSION_DIR/logs. Do NOT change any store's settings (no POST that could succeed on your own store) — POSTs only where they must be rejected. Base https://ml-api-beta.maillabs.com/api/v2.

## TC-34 (PSM-T38970) — 401 without / with invalid token
GET /stores/6/next-mailbox-number with no Authorization → expect 401; `Bearer invalid` → 401; GET /stores/6?with_extra_details=1 no token → 401; POST /stores/6 (form-data `_method=PUT`, mailbox_ranges_from[]=21, mailbox_ranges_to[]=28) no token → 401 and store 6 ranges unchanged (verify with operator_admin GET). Record status, body, errors[].uuid, UTC time.

## TC-35 (PSM-T38971) — 403 for another store
operator_admin (store 6) token: GET /stores/920/next-mailbox-number → 403; GET /stores/1146/next-mailbox-number → 403; GET /stores/920?with_extra_details=1 → 403; POST /stores/920 (_method=PUT, mailbox_ranges_from[]=1, mailbox_ranges_to[]=5) → 403, and store 920 ranges unchanged (verify as operator_albuquerque GET /stores/920?with_extra_details=1 → 10–99, 103–999).

## Extra API charters (report each as a finding: PASS/FAIL/QUESTION)
- Customer token (`user:abdelrhman@softxpertdev.com`) → GET /stores/6/next-mailbox-number → expect 401/403, never a number.
- Non-admin operator (qa.psm12419.op@softxpertdev.com, store 6) → GET /stores/6/next-mailbox-number → record (200 with same number as admin = acceptable read).
- Non-existent store id 99999999 and non-numeric id "abc" → 404/403/422, no 500.
- Wrong methods: POST/PUT/DELETE /stores/6/next-mailbox-number (operator_admin) → 404/405, nothing changes; no 500.
- Consistency: 3 quick calls for store 6 return the same value; response time of each (ms) — flag > 3 s.
- Response shape: exactly {"status":1,"data":{"mailbox_number":<int>}}; mailbox_number is an integer (not a string), never null while ranges exist.
