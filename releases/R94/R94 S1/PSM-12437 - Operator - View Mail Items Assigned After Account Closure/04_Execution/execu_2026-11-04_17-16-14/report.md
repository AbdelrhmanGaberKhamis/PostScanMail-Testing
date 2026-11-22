# PSM-12437 — Operator - View Mail Items Assigned After Account Closure — beta run

**Online report:** https://claude.ai/artifact/PgQS4QyyXDiYpXvBHUSe63
**Run summary (JSON):** [run-summary.json](./run-summary.json)
**Bugs:** [bugs/bug-list.md](./bugs/bug-list.md)

- Environment: beta (Operator https://operatorbeta.postscanmail.com/), mode parallel (10 executors + API follow-up), orchestrator DB checks (read-only) and re-tests, login mode fresh
- Started 2026-11-04 15:16 UTC, ended 16:10 UTC
- Specs: test/psm-12437/ (00-common facts + 01–10, 09b)

## Summary

| Total | Passed | Failed | Blocked | Flaky |
|---|---|---|---|---|
| 67 | 64 | 3 | 0 | 0 |

| Type | Passed | Failed | Blocked | Flaky |
|---|---|---|---|---|
| UI | 8 | 0 | 0 | 0 |
| Functional | 28 | 0 | 0 | 0 |
| Authentication | 3 | 0 | 0 | 0 |
| Authorization | 2 | 0 | 0 | 0 |
| Responsiveness | 2 | 0 | 0 | 0 |
| Mobile view | 2 | 0 | 0 | 0 |
| Figma | 2 | 0 | 0 | 0 |
| API | 11 | 0 | 0 | 0 |
| DB | 5 | 0 | 0 | 0 |
| Performance | 1 | 3 | 0 | 0 |

## Results

| TC | Zephyr | Status | Result |
|---|---|---|---|
| TC-01 | PSM-T38204 | passed | Header "New Items After Closing"; all 20 rows show whole numbers (no blank/null). |
| TC-02 | PSM-T38205 | passed | Order: checkbox, Mailbox, Area ID, Customer, Business Name, Closing Date, Total mail items, New Items After Closing, Discard. |
| TC-03 | PSM-T38206 | passed | "Total mail items" unchanged and sortable (sort_by=73). |
| TC-04 | PSM-T38207 | passed | 22446: 0 shown grey (class new-items-after-closing-zero, opacity 0.45), no pointer, click opens nothing. |
| TC-05 | PSM-T38208 | passed | 20666: 16 / 11, each value under its own header. |
| TC-06 | PSM-T38209 | passed | At 1440 px the header wraps onto 2 lines like the other long headers in the system (user: not a bug, D49 withdrawn). 3-digit Total 187 fits. |
| TC-07 | PSM-T38210 | passed | Arrow style matches the other columns and follows the active column. First click sorts ascending, like every existing column (user decision: PASS; TC expectation to correct). |
| TC-08 | PSM-T38211 | passed | 20666: New 11 = API new_items_after_closing_count 11; closed_at = deactivated_at = 2024-06-18 08:30:23. Profile has no item list. |
| TC-09 | PSM-T38212 | passed | Total 16 and New 11 in two separate columns. |
| TC-10 | PSM-T38213 | passed | 20666: 16 = 5 before + 11 after; 29590: 2 / 2 (New ≤ Total). |
| TC-11 | PSM-T38214 | passed | Assigned Mail ID 858282 to 29590 (complete-assign 200) → after F5 Total 2→3, New 2→3; API 3 / 3. |
| TC-12 | PSM-T38215 | passed | Assigned op 20811003 via API, navigated Mail → Reports → Closed Accounts (no F5) → New 3→4. |
| TC-13 | PSM-T38216 | passed | 22446 Mina Kim: Total 1, New "0" (grey, not blank). |
| TC-14 | PSM-T38217 | passed | Re-check 2026-11-05 (one attempt): 20666 Closing Date 2024-06-18 08:30:23, Total 16 / New 11; API items_count − new = 5 (items before closing not counted). (First run: FLAKY — API aborted once.) |
| TC-15 | PSM-T38218 | passed | 31013 (187 / 1): dialog "Discard Account Mail Items … cannot be undone"; recycle-account-items [25894] 200 (14.5 s) → account no longer listed (0 / 0). |
| TC-16 | PSM-T38219 | passed | Cancel closes the dialog, no recycle request; 20666 still 16 / 11. |
| TC-17 | PSM-T38220 | passed | Discard Selected (2) for 21615 + 21759: dialog "Discard Accounts Mail Items", success alert, both no longer listed. |
| TC-18 | PSM-T38221 | passed | After the discard, a new item (858284) assigned to 31013 → Total 1 / New 1: discarded items not counted. |
| TC-19 | PSM-T38222 | passed | Discard requests are created and completed at once at store 101; Reports → Operations Discard: 21615 = 14, 21759 = 2, 31013 = 189 (as expected). |
| TC-20 | PSM-T38223 | passed | Ascending (sort_by=183 asc): values never decrease, first rows 0. Reached on the first click (app-wide behaviour, user decision: PASS). |
| TC-21 | PSM-T38224 | passed | Descending (second click): 11, 11, 4, 1 … 0; highest = 11. |
| TC-22 | PSM-T38225 | passed | Page 2 continues the descending order (≤ last value of page 1). |
| TC-23 | PSM-T38226 | passed | Search "mona" + sort both directions: filtered rows only, search kept. |
| TC-24 | PSM-T38227 | passed | Default Closing Date ascending (sort_by=125 asc); new column without arrow. |
| TC-25 | PSM-T38228 | passed | After Mail → back to the report: Closing Date ascending again. |
| TC-26 | PSM-T38229 | passed | Total, Business Name and Closing Date still sort; arrow follows the column (first click ascending everywhere, user decision: PASS). |
| TC-27 | PSM-T38230 | passed | Search 20666 → 1 row 16 / 11; clear (×) → full list, page 1, Closing Date asc; no empty search parameter sent. |
| TC-28 | PSM-T38231 | passed | "Mina Kim" → 22446 1 / 0; unknown name → "No closed accounts found with items to discard." (See D50 for search after ×.) |
| TC-29 | PSM-T38232 | passed | Pages 1, 2, 4 load ("21 - 40 of 77", "61 - 77 of 77"); both counts on every row. |
| TC-30 | PSM-T38233 | passed | Discard Selected (2) → (1) → (20) select all → (0) disabled. |
| TC-31 | PSM-T38234 | passed | Title + help "?" (tooltip text as expected), search, Discard Selected (0), grid, pagination; existing columns unchanged. |
| TC-32 | PSM-T38235 | passed | Multi-store account 178: store-101 report shows only mailbox 13973 with 1 / 1. Re-check 2026-11-05: with 1 more item at store 1022 (mailbox 91) the store-101 count stays 1 and the store-1022 report shows its own 1 / 1 — items of other stores are not counted. |
| TC-33 | PSM-T38236 | passed | Re-check 2026-11-05: account 178 got 1 item at store 1022 (operator albuquerque-admin@, mailbox 91) and has 1 at store 101 (13973). Discard from the store-101 UI → recycle-account-items [178] 200; store 101: not listed (item status 12); store 1022: still 1 / 1 (item status 60). Only the logged-in store was discarded. |
| TC-34 | PSM-T38237 | passed | Report URL without login → Operator login page, no data, no API call. |
| TC-35 | PSM-T38238 | passed | Re-test (user decision): expired token in localStorage + reload → /operators/actions/me 401 → login page, 0 rows. (Deleting the token without reload keeps the in-memory session — by design.) |
| TC-36 | PSM-T38239 | passed | Logout → login page; Back shows no report data, no API calls. |
| TC-37 | PSM-T38240 | passed | Other-store accounts (mailbox 63 / 91 of site 1022) not listed; API site 1022/1248 → 403. |
| TC-38 | PSM-T38241 | passed | Mailbox session (abdelrhman@) gives no access: Operator report → login page. |
| TC-39 | PSM-T38242 | passed | 1366: all columns, no overlap; 1024: card layout, no overlap. |
| TC-40 | PSM-T38243 | passed | 768: cards show the count; Discard dialog opens and cancels. |
| TC-41 | PSM-T38244 | passed | 375: "New Items After Closing" 11 (blue) / 0 (grey) and "Total mail items" on the cards. |
| TC-42 | PSM-T38245 | passed | 375: Discard dialog fits and cancels. No sort control on mobile for any column — same as the existing columns (user: OK). |
| TC-43 | PSM-T38246 | passed | ui-check (reference) PASS (header wrap = system-wide header behaviour, accepted); clicking a count opens nothing. |
| TC-44 | PSM-T38247 | passed | PSM-12630 verified fixed 2026-11-05: the 0 is #C5C5C5 at opacity 1 (system neutral grey, close to Figma) on desktop 1440 and mobile 375; blue 11 not clickable. (First run: FAIL, #9B9D9F.) |
| TC-45 | PSM-T38248 | passed | new_items_after_closing_count + items_count on every row; closed_at = deactivated_at on all 76 rows; 20666 = 16 / 11. (First pass blocked by an empty-search catalog entry, fixed.) |
| TC-46 | PSM-T38249 | passed | sort_by=183 asc: non-decreasing, first 0. |
| TC-47 | PSM-T38250 | passed | sort_by=183 desc: 11, 11, 4, 1 …; page 2 ≤ page 1 last value. |
| TC-48 | PSM-T38251 | passed | All 4 pages: New ≤ Total on 76 of 76 rows; 76 unique ids = total. |
| TC-49 | PSM-T38252 | passed | sort_by=999/abc → 422 "The selected sort by is invalid."; sort_order=sideways → 422; page 0/-1 → page 1; no 500. |
| TC-50 | PSM-T38253 | passed | No token 401; invalid token 404 "Invalid token" (known, accepted on PSM-12088); expired owner/admin/sub-user tokens 401 "Token expired"; no data. |
| TC-51 | PSM-T38254 | passed | Valid Mailbox owner, suspended owner, Operator-remote and (re-check 2026-11-05) Manager-remote tokens → 403 "Unauthorized access"; recycle with a Mailbox / Manager-remote token → 403; no data returned. |
| TC-52 | PSM-T38255 | passed | Other store site 1022 and site 999999 → 403 "Unauthorized access" (authorization before validation). |
| TC-53 | PSM-T38256 | passed | search=mona + sort: 5 rows, non-increasing; 20666 only 4044; special chars → 200 empty; 300 chars → 422 "may not be greater than 100". Search also matches the business name (user: intended). |
| TC-54 | PSM-T38257 | passed | API: 2 new items → no-token recycle 401 (nothing discarded) → operator recycle 200 → account no longer returned (0 / 0). |
| TC-55 | PSM-T38258 | passed | DB: account 4044 items assigned after closed_at (not deleted/trashed) = 11 = UI. |
| TC-57 | PSM-T38259 | passed | DB with the report filters (store 101, last status 60/4/8/70): total 16 = 5 before + 11 after = UI. |
| TC-58 | PSM-T38260 | passed | DB: account 25894 items assigned today now have last status 12 (Discard Completed) at site 101; no countable item left. |
| TC-59 | PSM-T38261 | passed | DB: new items 6181315 / 6181408 assigned_at 2026-11-04 15:29 / 15:31 > closed_at 2016-12-27; account_status 0; DB count 4 = UI. |
| TC-60 | PSM-T38262 | failed | First load 14.3 s (accounts API 13.97 s, TTFB 13.8 s); F5: 5.5 / 3.8 / 3.0 s. Under parallel load: 96–131 s (D52). |
| TC-61 | PSM-T38263 | passed | Sort by New Items After Closing: 4.2 s and 4.1 s; API 2.1–2.5 s. |
| TC-62 | PSM-T38264 | failed | Search "mona" + sort: 5.37 s (request 4.8 s); API alone 0.9–1.1 s (D52). |
| TC-63 | PSM-T38265 | failed | Customers list 2.8 s; sort by Name 5.02 s (request 4.87 s); search 1.55 s (D52). |
| TC-64 | PSM-T38266 | passed | Count 11 not clickable: cursor auto, click opens nothing, no request. |
| TC-65 | PSM-T38267 | passed | 24529: new item → New 1 → Reopen (status Suspended, as expected for a suspended account) → Close Account → new Closing Date 2026-11-04 15:34:39, count 0 (closure recycled the items; not listed). |
| TC-66 | PSM-T38268 | passed | Item after the re-close → New 1 (Closing Date 15:34:39); TC-65 item not counted. |
| TC-67 | PSM-T38269 | passed | API right after the re-close: account not returned (no items left, count 0); closed_at = 15:34:39. |
| TC-68 | PSM-T38270 | passed | DB: closed subscriptions (status 0) at store 101: 0 of 10,476 with closed_at ≠ deactivated_at; 575510 after re-close: both 15:34:39. |

## Unstable results

- TC-14 (PSM-T38217): attempt 1 infrastructure failure ("REQUEST FAILED: This operation was aborted"), passed on the one retry → FLAKY, not counted as a pass; re-run.

## User decisions in this run

- First click on any column sorts ascending (app-wide): PASS for TC-07/20/21/26 (behaves like the other columns); the test-case expectation should be corrected.
- TC-35: removing the token without reload is by design; re-tested with a real expired token → login page (PASS).
- A reopened account that was suspended stays Suspended (expected).
- The report search also matching the Business Name is intended; no sort control on mobile/tablet is OK (same as the other columns).
- The first-click wording was corrected in 8 Zephyr cases (PSM-T38210/23/24/25/26/28/29/63) with tools/zephyr.js update.
- TC-44: the 0 grey was compared with the system greys → darker than Figma and the system neutral grey (D53 candidate).

## Test data changes on beta

- Items assigned: 29590 (3915) +2 (858282, op 20811003); 31013 (25894) +3 then discarded twice; 21615 (85834) +1 and 21759 (543527) +1, discarded; 24529 (575510) +2; 13973 (178) +1.
- Discarded (recycled): all remaining items of 25894 (31013), 85834 (21615), 543527 (21759).
- Account 575510 (24529): owner email "elenadurrani25" → "elenadurrani25@example.com", reopened (Suspended) and closed again at 2026-11-04 15:34:39 (its items were recycled by the closure).

## Notes

- First API pass used an empty search parameter (API answers 422); search-less catalog entries were added and the blocked API cases re-run.
- Beta was slow under the parallel load (first grid loads 96–131 s); performance was re-measured afterwards with no other load.
- Discard requests complete immediately (Discard - Pending → Item Discarded in the same minute).
