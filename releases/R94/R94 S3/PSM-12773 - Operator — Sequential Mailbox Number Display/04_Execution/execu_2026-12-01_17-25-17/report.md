# PSM-12773 execution – execu_2026-12-01_17-25-17

- **Story:** [PSM-12773](https://softxpert.atlassian.net/browse/PSM-12773) Operator — Sequential Mailbox Number Display (In Testing; dev mostafa ahmed)
- **Environment:** beta — Operator https://operatorbeta.postscanmail.com/ (chunk 0.7ba6203b21063221.js), API https://ml-api-beta.maillabs.com/api/v2 (new GET /stores/{id}/next-mailbox-number)
- **Mode:** parallel, 4 qa-executor sessions (s6-range-matrix, s1146-hide-random-api, ro-ui-auth-responsive, ro-api-negative) + orchestrator store-920 chain · login mode fresh
- **Zephyr:** cycle PSM-R11 · **Online report:** https://claude.ai/artifact/Sx8PGraef1823rbPGqfXCN
- **Result:** 37 Pass · 1 Fail · 0 Question · 0 Blocked (of 38) · 1 defect (D76, Low)

| TC | Zephyr | Result | Evidence / note |
|---|---|---|---|
| TC-01 | PSM-T38936 | Pass | Store 6, range 20–25 saved → "1950 W Corporate Way Anaheim 2 PMB 21" (20 held); API next-mailbox-number = 21; reload → still 21. |
| TC-02 | PSM-T38937 | Pass | Range 1–10 → PMB 8 (1–7 held); range 18–22 → PMB 18. UI = API each time. |
| TC-03 | PSM-T38938 | Pass | Range 8–19 (none assigned) → PMB 8, the first number of the range; API 8. |
| TC-04 | PSM-T38939 | Pass | Ranges entered 33–38 then 8–15 → PMB 8 (lowest From). Saved ascending in DB (8–15, 33–38); the page keeps the typed order until reload. |
| TC-05 | PSM-T38940 | Pass | Ranges 1–7 (full) + 21–28 → PMB 21 (not 8, which is outside the ranges); API 21. |
| TC-06 | PSM-T38941 | Pass | Store 6: the executor could not find 5/29/30 in Manager "Release Mailbox #" (the search lists numbers containing the digits, 182 pages); a full API scan later found 5 (status 6) is releasable, 29/30 (status 4) are not — same as prestage (Q3). Re-run on store 920: 17 (closed 2026-06-26, still held) released through POST /stores/920/actions/released-mailbox-numbers (the Manager action) → 200 ["17"]; Your Address "102 Gold Ave SW PMB 17", API 17 (next was 325 before). |
| TC-07 | PSM-T38942 | Pass | Baseline range 1–2 (full), 1–7 held → PMB 8 (not 1/2, not 20, not highest + 1 = 747474748). API 8. |
| TC-08 | PSM-T38943 | Pass | Store 920, 24 released, ranges 103–999 only (325 free inside): page shows PMB 24 (outside the range) and the next customer (qa.psm12773.x2@) really got 24. Display = assignment (AC-03 OK). The backend uses released numbers before free in-range numbers; prestage (live code without PSM-12773) does the same (released 17 assigned with range 6000–6010 only) → existing behaviour, accepted by the tester (Q2). |
| TC-09 | PSM-T38944 | Pass | Store 920 next = 320; Manager Add Customer with Mailbox Number 320 (qa.psm12773.m1@) → sub 467308 = 320; next → 325 (321–324 held), page shows PMB 325. Manual number skipped. |
| TC-10 | PSM-T38945 | Pass | 5 reloads + navigate away and back → PMB 8 every time (before the change the number was random 1/2). |
| TC-11 | PSM-T38946 | Pass | Store 1146 (Hide unchecked): PMB 132, Ste 132, Unit 132, # 132 after each Save; API alias ids 1/5/4/2. Note: choosing Suite/Unit also ticks them in Customer Address Format Options. |
| TC-12 | PSM-T38947 | Pass | Anaheim admin → PMB 8 from /stores/6/next-mailbox-number; Albuquerque admin → PMB 285 from /stores/920/…; store-6 token on /stores/920/next-mailbox-number → 403 code 15 (uuid e5115d70-ed9b-11f1-8b25-b35d5356ae61). |
| TC-13 | PSM-T38948 | Pass | Store 920 page showed PMB 285; Manager Add Customer qa.psm12773.a1@ (no card) → subscription 467305 mailbox 285. (Signup page could not be used: Account step "Service is unavailable, please contact support." — POST /stores/920/crm/leads 503, not this story.) |
| TC-14 | PSM-T38949 | Pass | After 285: page PMB 291 (286–290 held by active subs); qa.psm12773.a2@ got 291; next 295 (292–294 held). |
| TC-15 | PSM-T38950 | Pass | Range 100–200 saved (PMB 100); subs 467294/467295/467300 keep mailbox 3/4/6 (DB + Customers list identical before/after). |
| TC-16 | PSM-T38951 | Pass | Page open with PMB 295; qa.psm12773.c1@ added → got 295; open page still PMB 295 without reload (accepted preview); reload → PMB 320. |
| TC-17 | PSM-T38952 | Pass | Saved 1–2 → 8, 21–28 → 21, 31–35 → 31, each without reload; next-mailbox-number fires after every Save (200). |
| TC-18 | PSM-T38953 | Pass | Typed 21–28 without Save → still PMB 8, no request sent; reload → range 1–2, PMB 8. |
| TC-19 | PSM-T38954 | Pass | Store 1146 Random → Sequential: the page calls next-mailbox-number right on the toggle (before Save) and shows # 132; Save → POST 200 → next called again → # 132. |
| TC-20 | PSM-T38955 | Pass | From 300 To 200 → "Invalid mailbox range."; Save sends nothing; number unchanged; reload → ranges unchanged. |
| TC-21 | PSM-T38957 | Pass | Rows 100–109 and 105–120 → "Mailbox range is overlapping."; Save sends nothing; reload → unchanged. |
| TC-22 | PSM-T38958 | Pass | Store 1146 (Hide checked on load): no "#" and no number; uncheck → "# 132" immediately; check → both gone, no Save needed. |
| TC-23 | PSM-T38959 | Pass | 3 uncheck/check cycles → always "# 132" (next available, not random). |
| TC-24 | PSM-T38960 | Pass | Saved Hide unchecked → reload shows number, show_mailbox_number=1; saved Hide checked → reload hidden, show_mailbox_number=0. |
| TC-25 | PSM-T38961 | Pass | Random 4 digits → # 3198, reloads 3945 / 8187 / 4711 (4 digits); no next-mailbox-number call while Random. |
| TC-26 | PSM-T38962 | Pass | Random + Hide checked → no prefix/number; uncheck → # 4711. |
| TC-27 | PSM-T38963 | Pass | Store 920 set to Random (4 digits) after 17 was released; Manager Add Customer qa.psm12773.rnd@ → mailbox 17 (the released number), not a 4-digit random number. Random display unchanged (UI showed a 4-digit sample PMB 3233). Released-first also applies in Random mode on prestage (live code: Random store got released 20) → existing behaviour, accepted by the tester (Q2). |
| TC-28 | PSM-T38964 | Pass | Operator role (qa.psm12419.op@) opens Mailbox Settings with the same editable form; PMB value = role-token API value at that moment. |
| TC-29 | PSM-T38965 | Pass | No session → login page, no Your Address, no API call; direct API no token → 401 code 32 (uuid bdfc0900-ed9c-11f1-8c8f-6b7729d42a9d); after login PMB 8. |
| TC-30 | PSM-T38966 | Pass | auth_token = "expired" + reload → login page; re-login works. /operators/actions/me answers 404 "Invalid token" (code 12) instead of 401 — known platform behaviour, accepted on PSM-12561/PSM-12088. |
| TC-31 | PSM-T38967 | Pass | GET /stores/1146/next-mailbox-number → 200 {"status":1,"data":{"mailbox_number":132}} (integer; shape OK). 126/128/130 (accounts closed 2026-06..11) skipped while 132 (closed 2026-05-26) offered → backend reuses closed numbers after ~6 months — accepted by the tester (Q1, existing assignment logic). |
| TC-32 | PSM-T38968 | Pass | 2000–2010 not free in 1146 (2004 held) → used 4000–4010: Save → API 4000, UI # 4000 (no reload); 4500–4505 + 4000–4010 entered higher first → 4000; restore → 132. |
| TC-33 | PSM-T38969 | Pass | 5 reads → 132 each; released_mailbox_numbers (0 rows, 0 reserved), ranges and subscription count (1390) unchanged. |
| TC-34 | PSM-T38970 | Pass | No token → 401 code 32 (uuid e6f2a7c0-ed9b-11f1-94ec-7b14c331dfb0); POST /stores/6 without token → 401, ranges unchanged. Notes: "Bearer invalid" → 404 code 12 (accepted platform behaviour); GET /stores/6?with_extra_details=1 without token → 422 "Parameter not allowed" (public store route, no extra details exposed). |
| TC-35 | PSM-T38971 | Pass | Store-6 token → /stores/920 and /stores/1146 next-mailbox-number 403 code 15; GET /stores/920?with_extra_details=1 403; POST /stores/920 403; store 920 ranges unchanged. Customer token → 403; POST/PUT/DELETE on next-mailbox-number → 405; id "abc" → 404; 3 calls 203–264 ms. |
| TC-36 | PSM-T38972 | Fail | 768×1024: scrollWidth 776 > innerWidth 768 (8 px horizontal scroll) from the page wrappers; Your Address itself fully visible. Defect D76 (Low; may predate the story). |
| TC-37 | PSM-T38973 | Pass | 375×812: radios, From/To, Hide and Save reachable; Your Address readable; Hide toggles prefix + number. Same page overflow (scrollWidth 551) — counted under D76. |
| TC-38 | PSM-T38974 | Pass | Store 6 range 29–35 → PMB 29 (API 29). 29/30 = subscriptions deactivated 2020/2021 (status 4), never released. Closed long ago → reused after ~6 months; tester accepted the 6-month reuse (Q1), so PMB 29 is correct. |

## Questions
- **Q1 — Closed numbers reused after ~6 months (TC-31, TC-38):** Resolved 2026-12-01: tester accepts the ~6-month reuse (existing assignment logic); the agreed rule is updated.
- **Q2 — Released numbers first, even outside the range and in Random mode (TC-08, TC-27):** Resolved: same on prestage (live code without PSM-12773) — store 920 with only range 6000–6010 assigned released 17; in Random mode assigned released 20 → existing behaviour, OK.
- **Q3 — Manager release list (TC-06):** Resolved: beta and prestage both offer status 0 and 6 (deactivated) numbers, not status 4 (closed) → existing behaviour, OK. Beta #5 (status 6) is releasable; 29/30 (status 4) are not.

## Notes
- **Signup blocked on beta:** The customer signup page stops at the Account step with "Service is unavailable, please contact support." (POST /stores/920/crm/leads 503). Customers for TC-13/14/16/09/27 were created with Manager → Add Customer (no card): qa.psm12773.a1@ (285), a2@ (291), c1@ (295), m1@ (320 manual), rnd@ (17), x1@ (325), x2@ (24) in store 920.
- **Data changes left on beta:** Store 920: numbers 17 and 24 released (released_mailbox_numbers rows 1342/1343) and re-assigned to rnd@/x2@; 7 QA customers added. Store settings of 6, 920 and 1146 restored and verified (6: 1–2, PMB, shown, next 8; 920: 10–99 + 103–999, PMB, shown, next 335; 1146: 100–109 + 111–1000, #, hidden, next 132).
- **Prestage comparison (2026-12-01 18:36–18:40 UTC):** Prestage store 920 (Manager admin): released 17 and 20, saved range 6000–6010, then Random 4; Manager Add Customer qa.psm12773.pre1@ → 17, qa.psm12773.pre2@ → 20; store restored to Sequential 7–9 (verified 200). Log: browser-sessions/prestage-baseline/logs/prestage-q2.log.
- **Known platform behaviour:** Invalid/expired token → 404 code 12 "Invalid token" instead of 401 (accepted earlier on PSM-12088/PSM-12561). GET /stores/{id} without a token returns the public store profile (200) and rejects with_extra_details with 422 — public signup route, not this story.
- **Customer Address Format Options:** Selecting Suite/Unit as Default Address Type also ticks them under Customer Address Format Options (existing behaviour; the executor unticked them on restore).

Run record: [run-summary.json](run-summary.json) · Bugs: [bugs/bug-list.md](bugs/bug-list.md)
