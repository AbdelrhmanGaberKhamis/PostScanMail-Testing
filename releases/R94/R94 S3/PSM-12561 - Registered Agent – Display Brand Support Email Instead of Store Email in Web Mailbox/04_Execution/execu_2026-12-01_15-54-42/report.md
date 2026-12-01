# PSM-12561 – Registered Agent – Display Brand Support Email Instead of Store Email in Web Mailbox — execution report

- Run: `execu_2026-12-01_15-54-42` · environment **beta** · parallel · 2026-12-01 13:54–14:11 UTC
- Online report: https://claude.ai/artifact/33NuPtMKnvUqBeLpTXJcDM
- Result: **19 pass / 0 fail / 0 blocked / 3 not run** · **0 bugs**

## Verdict

- Pass — the story works on beta. The Registered Agent details Email shows the brand store's support email (me84@ for brand-6 stores such as 1174 and 574, me@ for DEMO store 8) instead of the store email, for multi-address, single-address and admin sub-user sessions. The web app sends with_brand_store=1 and the API returns store.brand_store.support_email.
- A brand Support Email changed in Manager shows immediately; the other Registered Agent fields, label, position and responsive layout are unchanged. 19 of 19 executed checks pass; 0 bugs.
- Tester decisions: no store without a brand exists on beta (fallback checked on self-brand stores 6 and 8); no copy action on Email is by design (TC-07/TC-14 updated); silent token refresh is by design (TC-13); invalid token → 404 code 12 is accepted (TC-21); with_brand_store=true → 422 is a note only. Mobile apps (TC-15–17) not run.
- Run note: two executors switched a Registered Agent toggle off by accident (no confirmation on the toggle) and switched it back on — uas 483766 (abdelrhman@, store 1174) and uas 345081 (account 546789). Both are active again; the tester chose to ignore the side effect.

## Results

| TC | Zephyr | Status | Observed |
|---|---|---|---|
| TC-01 | PSM-T38892 | Pass | abdelrhman@softxpertdev.com → Settings → Registered Agent → expand "Abdelrhman" → Show details on "Enterprise, 1110, AL 36330" (store 1174): Email = me84@softxpertdev.com (brand 6). Request GET /user-aliases/780007/user-alias-store-subscriptions?…&with_store=1&with_brand_store=1… → 200; uas 483766 store.support_email me1174@, store.brand_store {id 6, support_email me84@}. Fix deployed. |
| TC-02 | PSM-T38893 | Pass | The store 1174 modal text contains no "me1174" (store email); only the brand email me84@softxpertdev.com is shown. |
| TC-03 | PSM-T38894 | Pass | Two brands, two emails: abdelrhman@ store 1174 (brand 6) → me84@softxpertdev.com; account 546789 via Manager Remote Login, store 8 DEMO (brand 8 = itself) → me@softxpertdev.com. Neither shows another brand's email. |
| TC-04 | PSM-T38895 | Pass | Tester decision: beta has no store without a brand store (DB: 0 stores with brand_instore_id NULL/0), so the fallback was checked on a self-brand store. Account 546789 (Manager Remote Login), store 8 (brand_instore_id 8): Email = me@softxpertdev.com = store 8 support email; not empty, no error. Response store.brand_store.support_email me@. |
| TC-05 | PSM-T38896 | Pass | Store 6 PostScan Mail (Anaheim CA, mbx 32924; its own brand store): Email = me84@softxpertdev.com, its own support email. |
| TC-06 | PSM-T38897 | Pass | Single-address account 116963 (Manager Remote Login, one RA row "Tradewinds Advisory Services", store 574, store email me@): Email = me84@softxpertdev.com (brand 6). Request GET /user-aliases/143143/user-alias-store-subscriptions?has_store_registered_agent=1&…&with_brand_store=1 → 200. Multi-address abdelrhman@ store 1174 → me84@, list request also carries with_brand_store=1. |
| TC-07 | PSM-T38898 | Pass | Updated by the tester (2026-12-01): there is no copy action on Email by design. The modal shows copy icons only next to Registered Agent and Physical Address; Email (and Phone) have none. Email = me84@softxpertdev.com. |
| TC-08 | PSM-T38899 | Pass | Manager → Stores → store 6 → Edit → Configuration → Support Email me84@ → ra.brand.qa@softxpertdev.com → Submit ("The store has been updated successfully"; DB confirmed 14:08). Mailbox: store 1174 and store 6 details both show ra.brand.qa@softxpertdev.com with no reload (no cached value). Restored to me84@softxpertdev.com (DB 14:10:40 and 14:11:24); store 1174 details show me84@ again. |
| TC-09 | PSM-T38900 | Pass | Store 1174 modal vs DB: Registered Agent "PSM Registered Agent Inc.2" (instore_registered_agent 1224), Physical Address "test / test, HI 213213", Phone 1212-1212-1212 (instore.support_phone), Annual Fees "$5.00 per month, per business name, billed annually.", Renewal Date 11/25/2026 (next_renewal_date 2026-11-25). All unchanged; only Email shows the brand email. |
| TC-10 | PSM-T38901 | Pass | Field order: Registered Agent, Physical Address, Phone, Email, Annual Fees, Renewal Date. Label "Email:" 16px/700 rgb(56,87,167) and value 16px/400 rgb(33,37,41), same as the other fields; value not clipped. |
| TC-11 | PSM-T38902 | Pass | Registered Agent copy → "PSM Registered Agent Inc.2"; Physical Address copy → "test / test, HI, 213213". Close and reopen → identical values; only known console noise. The Registered Agent page has no subscribe/manage buttons besides the row toggles (not clicked on purpose). |
| TC-12 | PSM-T38903 | Pass | Manager → account 546789 → Users & Recipients → Remote Login as "Abdelrhman1" (Admin User); /users/actions/me = abdelrhman1, is_admin 1, account 546789. Settings → Registered Agent → store 8 details: Email = me@softxpertdev.com, same as the owner. No password changed. |
| TC-13 | PSM-T38904 | Pass | By design (tester 2026-12-01): after removing auth_token/auth_token_date (also with cookies cleared) the app refreshes the session silently (POST /users/actions/refresh → 200) and shows the details. The API without a token is protected: GET /user-aliases/780007/user-alias-store-subscriptions?with_store=1&with_brand_store=1 → 401 code 32 "User not authenticated" (uuid a383c5a0-ed8f-11f1-94fc-e7831271876f, 14:01:10Z). |
| TC-14 | PSM-T38905 | Pass | 768×1024: no horizontal scroll, Email me84@ readable. 375×812: no horizontal scroll, Email wraps (me84@softx / pertdev.com) and is fully visible. (No Email copy step: no copy action on Email by design.) |
| TC-15 | PSM-T38906 | Not run | Not run (tester decision 2026-12-01: mobile apps later). |
| TC-16 | PSM-T38907 | Not run | Not run (tester decision 2026-12-01: mobile apps later). |
| TC-17 | PSM-T38908 | Not run | Not run (tester decision 2026-12-01: mobile apps later). |
| TC-18 | PSM-T38909 | Pass | Web request captured: GET /api/v2/user-aliases/780007/user-alias-store-subscriptions?has_store_registered_agent=0&with_user_alias=0&with_address=1&per_page=5&page=1&with_store=1&with_brand_store=1&with_registered_agent_subscription=1&with_store_registered_agent=1&with_latest_registered_agent_subscription=1 → 200, status 1; uas 483766 (store 1174) store.support_email me1174@, store.brand_store {id 6, support_email me84@}. Root /user-alias-store-subscriptions with the flag: every row carries store.brand_store. |
| TC-19 | PSM-T38910 | Pass | Without the flag and with with_brand_store=0 (alias path and root): 200, no brand_store key, store.support_email still present. |
| TC-20 | PSM-T38911 | Pass | with_brand_store=abc → 422 "The with brand store field must be true or false." (uuid 63261ef0-ed8f-11f1-81ba-e535e4e2b163); =5 → 422 (uuid 638e87e0-ed8f-11f1-b50a-897296fe2193); =1 → 200. Observation (note only, tester): =true is also rejected with 422 (uuid 6404de60-ed8f-11f1-9d38-03492f45fe26) although the message says "true or false"; the web sends 1. |
| TC-21 | PSM-T38912 | Pass | No Authorization header → 401 code 32 "User not authenticated" (uuid 71c99970-ed8f-11f1-9880-1f244c6b8997), no data. Invalid bearer token → 404 code 12 "Invalid token" (uuid 721ba9d0-ed8f-11f1-9cab-6bea377fb24a), no data — accepted API-wide behaviour (tester 2026-12-01; same on /users/actions/me). Logged-out token step not executed. |
| TC-22 | PSM-T38913 | Pass | Store 6 row (uas 483765): brand_store.id 6 (itself), brand_store.support_email = store.support_email = me84@softxpertdev.com. DB: 0 stores with brand_instore_id NULL/0 (no store without a brand on beta; tester decision: self-brand stores cover the fallback). |

## Evidence

Per-session screenshots and logs: `browser-sessions/<session>/{screenshots,logs}`. Run record: `run-summary.json`. Bugs: `bugs/bug-list.md`.
