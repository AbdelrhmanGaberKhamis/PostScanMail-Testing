# PSM-12419 — Operator - Assign Mail Items to Closed Accounts — beta run

**Online report:** {{ONLINE_URL}}
**Run summary (JSON):** [run-summary.json](./run-summary.json)
**Bugs:** [bugs/bug-list.md](./bugs/bug-list.md)

- Environment: beta (Operator https://operatorbeta.postscanmail.com/), mode parallel (6 browser executors) + orchestrator API and DB checks, login mode fresh
- Started 2026-11-02 16:31 UTC, ended 17:15 UTC
- Zephyr: cycle PSM-R1 "PSM-12419 - beta run" (results push prepared, dry run)

## Summary

| Total | Passed | Failed | Blocked | Not run (performance skipped) |
|---|---|---|---|---|
| 93 | 83 | 1 | 3 | 6 |

| Type | Passed | Failed | Blocked | Not run |
|---|---|---|---|---|
| UI | 16 | 0 | 0 | 0 |
| Functional | 31 | 0 | 1 | 0 |
| Authentication | 4 | 0 | 0 | 0 |
| Authorization | 1 | 0 | 2 | 0 |
| Responsiveness | 3 | 0 | 0 | 0 |
| Mobile view | 3 | 0 | 0 | 0 |
| Figma | 3 | 0 | 0 | 0 |
| API | 14 | 1 | 0 | 0 |
| DB | 8 | 0 | 0 | 0 |
| Performance | 0 | 0 | 0 | 6 |

## Results

| TC | Zephyr | Status | Result |
|---|---|---|---|
| TC-01 | PSM-T37976 | passed | Header Mailbox / Customer / Status / upload icon; ui-check (reference) PASS + warning (column widths/pill colours, see D38). |
| TC-02 | PSM-T37977 | passed | 29590 → "`Nicola Tewhare" and "Tewhare Publishing" both show the red "Closed" pill. |
| TC-03 | PSM-T37978 | passed | Suspended "Jamie Syed" 22987 and Active "Kenneth Hurd" 89166 show no label. Payment Issue part not verifiable (no status-3 account at store 101). |
| TC-04 | PSM-T37979 | passed | Pending dropdown: red "Closed" (rgb 210,55,65) before 29590. |
| TC-05 | PSM-T37980 | passed | Flagged dropdown shows the Closed label. |
| TC-06 | PSM-T37981 | passed | Returned dropdown shows the Closed label. |
| TC-07 | PSM-T37982 | passed | Mailbox 33103: all 9 recipients show "Closed". |
| TC-08 | PSM-T37983 | passed | Shortened at 1024 px with …; title attribute holds the full name. |
| TC-09 | PSM-T37984 | passed | Pending dropdown: title tooltip with the full name. |
| TC-10 | PSM-T37985 | passed | Flagged dropdown: title tooltip with the full name. |
| TC-11 | PSM-T37986 | passed | Returned dropdown: title tooltip with the full name. |
| TC-12 | PSM-T37987 | passed | A→Z (case-insensitive) with Closed rows mixed in; leading punctuation follows MySQL collation. |
| TC-13 | PSM-T37988 | passed | Mailbox 10043: accounts 1771 and 73846, all Closed, A→Z. |
| TC-14 | PSM-T37989 | passed | Re-tested with mailbox 23690 (spec data "Rhonda Hurd" is Transferred): Closed "Daniel Tull" + Active "Julie Kahler"/"Specialized Psychology Services, LLC", same number, A→Z. |
| TC-15 | PSM-T37990 | passed | Load More appends page 2 (5 per page); labels and A→Z kept. |
| TC-16 | PSM-T37991 | passed | "There are no records to display." / dropdown "No Results." |
| TC-17 | PSM-T37992 | passed | "Tewhare" returns the Closed recipient with the pill. |
| TC-18 | PSM-T37993 | passed | 29590 returns the Closed recipient. |
| TC-19 | PSM-T37994 | passed | Pending popup by name. |
| TC-20 | PSM-T37995 | passed | Pending popup by mailbox number. |
| TC-21 | PSM-T37996 | passed | Flagged popup by name and number. |
| TC-22 | PSM-T37997 | passed | Returned popup by name and number. |
| TC-23 | PSM-T37998 | passed | "tewh", "TEWHARE", "2959" all include 29590 Closed. |
| TC-24 | PSM-T37999 | passed | Upload & Assign → upload 200, lock 200, complete-assign 200; new item 6181431 (barcode 858382) on 29590. (Weight candidate D45.) |
| TC-25 | PSM-T38000 | passed | Pending item 6181299 assigned; toast "Mail assigned to `Nicola Tewhare - 29590." |
| TC-26 | PSM-T38001 | passed | Flagged item 6181316 assigned. |
| TC-27 | PSM-T38002 | passed | Returned item 6127844 assigned. |
| TC-28 | PSM-T38003 | passed | Still Closed (UI pill + API account_status 0; DB unchanged). |
| TC-29 | PSM-T38004 | passed | No discard/recycle request; Mail Management shows "Item Assigned" (DB: only upload + assign operations). |
| TC-30 | PSM-T38005 | passed | Count went 0 → 5 → 7, rising exactly with the assignments (incl. 2 API assignments). |
| TC-31 | PSM-T38006 | passed | Requirement updated 2026-11-05 (no notification for Closed accounts): no New Mail email while Closed for item 6181304 (account 2670) nor for the 12 recipient-type items (accounts 809453 and 377, 2026-11-03). Note: suppression relies on a User not found exception (see PSM-12603). |
| TC-32 | PSM-T38007 | passed | Re-test 2026-11-05 (PSM-12603 fixed): item 6182310 assigned 12:28:10 UTC to Closed account 3915 (29590, alias 6630) -> no PushNotificationEvent, no AssignedItemsEvent, no New Mail email (only ActionEvent / statistics / lock events). Active control 809453 item 6181462 still got its push and email. Evidence: ../execu_2026-11-05_13-39-36/browser-sessions/notif-retest-142853-9c4d/ |
| TC-93 | PSM-T38271 | passed | Active account 377: item 6181314 (858281) assigned 2026-11-03 23:47:17 → New Mail email to support@ 23:47:21 (Success), AssignedItemsEvent Before→After, push event as before; control 2026-11-02 item 6181303 → email 16:42:53. |
| TC-33 | PSM-T38008 | passed | Closed & Deleted 6033 (15541) never listed. |
| TC-34 | PSM-T38009 | passed | Inactive 1220 (30094) never listed. |
| TC-35 | PSM-T38010 | blocked | Completion run: no Payment Issue account at store 101 and no Manager/Operator action can set status 3. |
| TC-36 | PSM-T38011 | passed | Suspended and Active (Justin Miller 10009) listed without labels and selectable; Active assign verified in TC-47. |
| TC-37 | PSM-T38012 | passed | Completion run: Active account 173 with only its Store 6 subscription closed (mailbox 28298) is not labelled Closed; it is not listed at all (question raised). |
| TC-38 | PSM-T38013 | passed | "fdgdfg" (removed 2014-05-14, account closed 2014-11-03) not listed. |
| TC-39 | PSM-T38014 | passed | Account 2670 reopened in tab 2, then Assign in tab 1 succeeded. |
| TC-40 | PSM-T38015 | passed | Follow-up 2026-11-03: existing Closed & Deleted account 550048 (mailbox 15318) is not found by mailbox, names or business name; direct complete-assign of item 20810366 -> 404 "User not found"; item stays Pending (no new deletion needed). Evidence: ../execu_2026-11-02_22-09-44/api-checks/tc40-assign-550048.txt |
| TC-41 | PSM-T38016 | passed | Mocked 500 → inline error, item stays Pending, account still Closed (DB: item unassigned). |
| TC-42 | PSM-T38017 | passed | Item 6181304 assigned while Closed shows in the owner Inbox after reopen. |
| TC-43 | PSM-T38018 | passed | Bulk Upload has no recipient lookup; unchanged. |
| TC-44 | PSM-T38019 | passed | No Closed label on Mail Management / Search Mail. |
| TC-45 | PSM-T38020 | passed | Customers list keeps its existing status display. |
| TC-46 | PSM-T38021 | passed | Double-click sent one complete-assign; one assignment. |
| TC-47 | PSM-T38022 | passed | 403 "Operation not allowed" + "1 item has already been assigned."; no second assignment (extra toast D44). |
| TC-48 | PSM-T38023 | passed | No session → login page, no API calls. |
| TC-49 | PSM-T38024 | passed | After logout both URLs → login page. |
| TC-50 | PSM-T38025 | passed | Logout in another tab closes the popup and redirects; item stays Pending; old token → 404 (known). |
| TC-51 | PSM-T38026 | passed | Back after logout keeps the login page, no data. |
| TC-52 | PSM-T38027 | blocked | Only roles exist (Admin / Operator), no upload/assign permission or setting; Operator-role menu not checkable: new QA operator 107240 has no password. |
| TC-53 | PSM-T38028 | blocked | QA operator qa.psm12419.op@softxpertdev.com created (id 107240) but no password can be set (invite/reset by email only), so it cannot log in. |
| TC-54 | PSM-T38029 | passed | UI: mailbox 40 (store 1022) never listed; API: other-store-only Closed 599316 not returned and assign rejected 403. |
| TC-55 | PSM-T38030 | passed | 1920/1366/1024: aligned, pill not cut, no overlap. |
| TC-56 | PSM-T38031 | passed | 1024: upload form usable. |
| TC-57 | PSM-T38032 | passed | Dropdown at 1366/1024: no overlap, ellipsis, Load More reachable. |
| TC-58 | PSM-T38033 | passed | 390 px: card layout, Closed pill visible. |
| TC-59 | PSM-T38034 | passed | Re-test 2026-11-05 (D37 fixed): at 390x844, 360x740 and 412x915 the red "Closed" label and the full mailbox number 29590 fit inside the dropdown (status 52/52 px, mailbox 56/56 px, 10 px to the edge); long names truncate with an ellipsis; 1366x768 unchanged. Evidence: ../execu_2026-11-05_13-39-36/browser-sessions/d37-retest-133936-6f70/ |
| TC-60 | PSM-T38035 | passed | At 390 px the long name wraps and is fully visible. |
| TC-61 | PSM-T38036 | passed | Colours/columns differ from Figma 1965-1339, but the user confirmed the design is wrong and the system colours apply (D38 withdrawn). |
| TC-62 | PSM-T38037 | passed | ui-check reference PASS (name left, red Closed, number right, Load More). |
| TC-63 | PSM-T38039 | passed | Columns and Discard match Figma 1965-1010; the "New Items After Closing" label belongs to another story (D39 out of scope). |
| TC-64 | PSM-T38040 | passed | search 29590 with filter 1,0,2,3 → 200, alias 6630 account_status 0, mailbox 29590. |
| TC-65 | PSM-T38041 | passed | Closed & Deleted 6033 not returned with filter 0 or 1,0,2,3. |
| TC-66 | PSM-T38042 | passed | Inactive 1220 not returned with 1,0,2,3 (returned only when -1 is requested explicitly — note). |
| TC-67 | PSM-T38043 | passed | No filter and [1,2,3] → no Closed rows. |
| TC-68 | PSM-T38044 | passed | Mobile headers without filter → no Closed rows. Note: server still honours an explicit filter 0 from a mobile client. |
| TC-69 | PSM-T38045 | passed | Pages 1–2 A→Z for letters/digits; leading punctuation in MySQL collation order. |
| TC-70 | PSM-T38046 | passed | lock + complete-assign {ids, user_id 4194, user_alias_id 6630, carrier_ids [1]} → 200; op left Returned list. (Without lock → 403 code 91.) |
| TC-71 | PSM-T38047 | passed | After assign: account_status 0, closed_at 2016-12-27 23:15:37, allow_reopen 1, subscription_status 0, deactivated_at unchanged. |
| TC-72 | PSM-T38048 | passed | Assign to Closed & Deleted 6033 → 404 "User not found". |
| TC-73 | PSM-T38049 | passed | Other store: GET service-sites/1022/users-aliases → 403; assign to other-store-only Closed 599316 → 403 "Unauthorized access". |
| TC-74 | PSM-T38050 | passed | No token → 401 "User not authenticated" (search + assign). |
| TC-75 | PSM-T38051 | failed | Invalid / forged token → 404 "Invalid token" instead of 401 (known behaviour accepted on PSM-12088; no new bug). |
| TC-76 | PSM-T38052 | passed | Mailbox tokens (owner, admin, sub-user, not-eligible, suspended): assign → 403; search → 404 "Operator not found"; no data exposed. |
| TC-77 | PSM-T38053 | passed | Two parallel assigns → one 200, one 403 code 91. |
| TC-78 | PSM-T38054 | passed | Missing fields / bad ids / bad carrier / foreign alias → 422 or 404 with messages; per_page 21 → 422. |
| TC-79 | PSM-T38055 | passed | item 6181299/6181316/6127844/6181300/6181431: assigned_user_alias_id 6630, assigned_at set, assigned_by 188, is_assigned_by_ocr 0. |
| TC-80 | PSM-T38056 | passed | account 3915: account_status 0, closed_at 2016-12-27 23:15:37, allow_reopen 1, deleted_at NULL — unchanged. |
| TC-81 | PSM-T38057 | passed | account_instore_subscription 3625 (29590): subscription_status 0, deactivated_at 2016-12-27 23:15:37; no new row. |
| TC-82 | PSM-T38058 | passed | mail_operation for the items: only upload (27) and assign (14, status 60); no discard/recycle operation. |
| TC-83 | PSM-T38059 | passed | 3915 eligible (status 0, info kept) → returned; 6033 (is_delete_account_info 1) → not returned. |
| TC-84 | PSM-T38060 | passed | Mailbox 23690: account 66 Closed + 526007 Active (subscription 1); both shown in search. |
| TC-85 | PSM-T38061 | passed | Failed item 6181302: assigned_user_alias_id NULL; account 3915 still 0. |
| TC-86 | PSM-T38062 | passed | "fdgdfg" deleted_at 2014-05-14 < closed_at 2014-11-03 → not listed (UI TC-38). |
| TC-87 | PSM-T38063 | na | Performance skipped in this run (user decision 2026-11-02). |
| TC-88 | PSM-T38064 | na | Performance skipped in this run (user decision 2026-11-02). |
| TC-89 | PSM-T38065 | na | Performance skipped in this run (user decision 2026-11-02). |
| TC-90 | PSM-T38066 | na | Performance skipped in this run (user decision 2026-11-02). |
| TC-91 | PSM-T38067 | na | Performance skipped in this run (user decision 2026-11-02). |
| TC-92 | PSM-T38068 | na | Performance skipped in this run (user decision 2026-11-02). |

## Unstable results

None (no flaky scenarios, no retries).

## Test data changes on beta

- Items assigned to Closed account 3915 (29590): 6181299, 6181316, 6127844, 6181300, 6181417, 6181418, new upload 6181431. Item 6181301 assigned to Active Justin Miller (10009). Flagged ops 20810384–86 were flagged for the run.
- Account 2670 (17167) reopened (now Active); owner email set to sammydean.2670@softxpertdev.com and password to the beta default; items 6181303/6181304 assigned to it.

## Notes

- Spec test data "Rhonda Hurd" (mailbox 1000) is Transferred, not Active; TC-14 re-tested with mailbox 23690.
- Popup "Mail ID" shows the barcode, not the item id.
- Search API answers slowly (3–12 s; Mail Management "Assigned Mail" search 67 s+).
- Mobile clients still get Closed rows if they explicitly send filter 0 (server honours the client filter).
