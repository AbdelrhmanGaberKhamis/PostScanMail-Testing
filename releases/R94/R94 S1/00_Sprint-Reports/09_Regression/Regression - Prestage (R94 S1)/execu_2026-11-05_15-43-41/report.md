# R94 S1 Regression — Prestage

2026-11-05 · prestage · parallel (3 executors + API) · **26 pass / 0 fail / 1 blocked** of 27

| ID | Zephyr | Set | Check | Result | Evidence |
|---|---|---|---|---|---|
| TC-02 | PSM-T37977 | PSM-12419 smoke | Closed label on Upload By Customer | PASSED | 24888: Chaand Brands + Farooq Syed show red "Closed" |
| TC-18 | PSM-T37993 | PSM-12419 smoke | Find Closed recipient by mailbox (Upload By Customer) | PASSED | Search 24888 finds both Closed recipients |
| TC-04 | PSM-T37979 | PSM-12419 smoke | Closed label in Assign Mail Pending dropdown | PASSED | Farooq Syed / Closed (red) / 24888 |
| TC-20 | PSM-T37995 | PSM-12419 smoke | Find Closed recipient by mailbox (Pending) | PASSED | 24888 gives 2 rows with Closed + number |
| TC-25 | PSM-T38000 | PSM-12419 smoke | Assign pending mail to a Closed recipient | PASSED | Toast "Mail assigned to Farooq Syed - 24888.", complete-assign 200 |
| TC-24 | PSM-T37999 | PSM-12419 smoke | Upload new mail to a Closed recipient | PASSED | Upload By Customer to 24888 uploaded + assigned (Mail ID 941105003) |
| TC-28 | PSM-T38003 | PSM-12419 smoke | Account stays Closed after assignment | PASSED | 24888 still Closed in the report, Operator and Manager (Total 10, New 2) |
| TC-33 | PSM-T38008 | PSM-12419 smoke | Closed & Deleted not searchable | PASSED | User decision 2026-11-05: self_deleted 37567 / 27305 have is_delete_account_info = 0 (Closed only) so being listed is expected (on beta the same accounts 542810 / 598085 are still Active). 8 mailboxes that are Closed & Deleted on beta (15318, 44828, 41251, 22424, 12846, 13526, 19858, 33657) and 15541 return 0 results on prestage search with filter [1,0,2,3]. |
| TC-36 | PSM-T38011 | PSM-12419 smoke | Active recipients assign as before | PASSED | 22850: no Closed label; toast "Mail assigned to Thomas Ferguson - 22850." |
| TC-31 | PSM-T38006 | PSM-12619 smoke | No New Mail email for a Closed account | PASSED | Closed 17733 item 6332736 (14:03:57): no New Mail email |
| TC-32 | PSM-T38007 | PSM-12619 smoke | No push / in-app for a Closed account | PASSED | No PushNotificationEvent for item 6332736 |
| TC-93 | PSM-T38271 | PSM-12619 smoke | Active-account notifications unchanged | PASSED | 22850 item 6332739: email 14:06:03 Success + push userIdArr [465] |
| TC-64 | PSM-T38039 | PSM-12419 smoke | API search returns Closed with status | PASSED | search 24888 with filter [1,0,2,3] returns 200, account_status 0 |
| TC-70 | PSM-T38045 | PSM-12419 smoke | API assign to Closed | PASSED | complete-assign returned 200 status 1 for Closed 24888 / 17733 / 15448 (r1, r2, r3) |
| TC-72 | PSM-T38047 | PSM-12419 smoke | API rejects Closed & Deleted | BLOCKED | No Closed & Deleted account inside service site 101 on prestage (15541 is hidden by store scope), so the reject-on-assign call could not be made |
| 37-TC-01 | PSM-T38204 | PSM-12437 smoke | New Items After Closing column | PASSED | Column after Total mail items, before Discard |
| 37-TC-24 | PSM-T38227 | PSM-12437 smoke | Default sort by Closing Date | PASSED | sort_by=125 asc on open |
| 37-TC-13 | PSM-T38216 | PSM-12437 smoke | 0 when nothing assigned after closing | PASSED | Page 1 rows show 0 |
| 37-TC-20 | PSM-T38223 | PSM-12437 smoke | Ascending sort | PASSED | sort_by=183 asc |
| 37-TC-21 | PSM-T38224 | PSM-12437 smoke | Descending sort | PASSED | sort_by=183 desc: 2, 1, 1, 0, 0 |
| 37-TC-08 | PSM-T38211 | PSM-12437 smoke | Count = items assigned after closing | PASSED | 15448: Total 4 to 5, New 0 to 1 |
| 37-TC-11 | PSM-T38214 | PSM-12437 smoke | Count +1 after a new assignment | PASSED | 15448: New 1 to 2 after refresh |
| 37-TC-15 | PSM-T38218 | PSM-12437 smoke | Discard sets counts to 0 | PASSED | 22446 Discard all returned 200, account left the report (success toast not captured) |
| 37-TC-45 | PSM-T38248 | PSM-12437 smoke | API returns new_items_after_closing_count | PASSED | 20 rows, field present, never greater than items_count |
| DR-PSM-12603 | — | Defect regression | No push / email for Closed (PSM-12603) | PASSED | Fix holds on prestage |
| DR-PSM-12630 | — | Defect regression | 0 in system grey (PSM-12630) | PASSED | rgb(197,197,197) #C5C5C5, not a link |
| DR-D37 | — | Defect regression | Full mailbox number at 390 px (D37) | PASSED | mailbox column 56/56, Closed 52/52, row edge 320 < 390 |

## Extra API checks
| Check | Result |
|---|---|
| TC-67 default filter hides Closed | PASS |
| TC-74 no token returns 401 | PASS |
| TC-75 invalid token returns 404 "Invalid token" (known, accepted on PSM-12088) | FAIL (known) |

## Decision (2026-11-05)
self_deleted accounts 37567 / 27305 have is_delete_account_info = 0 = Closed only, so being listed with the Closed label is expected (user decision). TC-33 = PASS.

## Data created / changed on prestage
anaheim-admin@ password; tj@ (22850) and support@ emails + passwords; items assigned to 24888, 17733, 15448, 22446 (22446 discarded) and 22850; one bulk-upload card deleted.
