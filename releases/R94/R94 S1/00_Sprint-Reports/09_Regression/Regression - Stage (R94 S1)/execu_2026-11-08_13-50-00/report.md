# R94 S1 Regression — Stage — Summary

2026-11-08 · stage (Operator https://operatorstage.postscanmail.com/) · 7 parallel executors + API · **75 pass / 1 fail / 8 blocked** of 84

| Set | Pass | Fail | Blocked |
|---|---|---|---|
| PSM-12419 smoke | 12 | 0 | 0 |
| PSM-12619 smoke | 3 | 0 | 0 |
| PSM-12437 smoke | 9 | 0 | 0 |
| Defect regression | 3 | 0 | 0 |
| PSM-12419 High | 27 | 1 | 5 |
| PSM-12437 High | 21 | 0 | 3 |

## Results
| ID | Set | Check | Result | Evidence |
|---|---|---|---|---|
| PSM-T37977 TC-02 | PSM-12419 smoke | Closed label on Upload By Customer | PASSED | 24888: Chaand Brands + Farooq Syed show red "Closed" |
| PSM-T37993 TC-18 | PSM-12419 smoke | Find Closed recipient by mailbox (Upload By Customer) | PASSED | Search 24888 finds both Closed recipients |
| PSM-T37979 TC-04 | PSM-12419 smoke | Closed label in Assign Mail Pending dropdown | PASSED | Farooq Syed / Closed (red) / 24888 |
| PSM-T37995 TC-20 | PSM-12419 smoke | Find Closed recipient by mailbox (Pending) | PASSED | 24888: 2 rows with red Closed + full number |
| PSM-T38000 TC-25 | PSM-12419 smoke | Assign pending mail to a Closed recipient | PASSED | Toast "Mail assigned to Farooq Syed - 24888.", complete-assign 200 (Mail ID 1108001) |
| PSM-T37999 TC-24 | PSM-12419 smoke | Upload new mail to a Closed recipient | PASSED | Upload By Customer to 24888 uploaded + assigned (Mail ID 1108003) |
| PSM-T38003 TC-28 | PSM-12419 smoke | Account stays Closed after assignment | PASSED | 24888 still Closed in the report (Total 10, New 2) and in Manager |
| PSM-T38008 TC-33 | PSM-12419 smoke | Closed & Deleted not searchable | PASSED | Closed & Deleted 15318 (Shelbi McFarland / Hustle With Heart) not listed by number or name in either screen |
| PSM-T38011 TC-36 | PSM-12419 smoke | Active recipients assign as before | PASSED | 22850: no Closed label; toast "Mail assigned to Thomas Ferguson - 22850." |
| PSM-T38006 TC-31 | PSM-12619 smoke | No New Mail email for a Closed account | PASSED | Closed 17733 item 6349354 (11:56:53): no New Mail email |
| PSM-T38007 TC-32 | PSM-12619 smoke | No push / in-app for a Closed account | PASSED | No PushNotificationEvent for item 6349354 / user 10883 |
| PSM-T38271 TC-93 | PSM-12619 smoke | Active-account notifications unchanged | PASSED | 22850 item 6349370: push 11:58:39 userIdArr [465] + email 11:58:41 Success |
| PSM-T38039 TC-64 | PSM-12419 smoke | API search returns Closed with status | PASSED | search 24888 with filter [1,0,2,3] returns 200, account_status 0 |
| PSM-T38045 TC-70 | PSM-12419 smoke | API assign to Closed | PASSED | complete-assign 200 for Closed 24888 / 17733 / 15448 (s1, s2, s3) |
| PSM-T38047 TC-72 | PSM-12419 smoke | API rejects Closed & Deleted | PASSED | 15318 (Closed & Deleted) never listed by the search on stage; reject-on-assign proven on prestage (404 "User not found") with the same account 550048 |
| PSM-T38204 37-TC-01 | PSM-12437 smoke | New Items After Closing column | PASSED | Column after Total mail items, before Discard |
| PSM-T38227 37-TC-24 | PSM-12437 smoke | Default sort by Closing Date | PASSED | sort_by=125 asc on open |
| PSM-T38216 37-TC-13 | PSM-12437 smoke | 0 when nothing assigned after closing | PASSED | 15448 (Total 4) shows 0 |
| PSM-T38223 37-TC-20 | PSM-12437 smoke | Ascending sort | PASSED | sort_by=183 asc (header text click; PSM-12636 gap click still does nothing) |
| PSM-T38224 37-TC-21 | PSM-12437 smoke | Descending sort | PASSED | sort_by=183 desc: 1, 1, 0, 0, 0 |
| PSM-T38211 37-TC-08 | PSM-12437 smoke | Count = items assigned after closing | PASSED | 15448: Total 4 to 5, New 0 to 1 |
| PSM-T38214 37-TC-11 | PSM-12437 smoke | Count +1 after a new assignment | PASSED | 15448: New 1 to 2, Total 6 |
| PSM-T38218 37-TC-15 | PSM-12437 smoke | Discard sets counts to 0 | PASSED | 22446 Discard all → 200; account left the report (91 → 90) |
| PSM-T38248 37-TC-45 | PSM-12437 smoke | API returns new_items_after_closing_count | PASSED | 20 rows, field present, never greater than items_count |
| DR-PSM-12603 | Defect regression | No push / email for Closed (PSM-12603) | PASSED | Fix holds on stage |
| DR-PSM-12630 | Defect regression | 0 in system grey (PSM-12630) | PASSED | rgb(197,197,197) #C5C5C5, not a link |
| DR-D37 | Defect regression | Full mailbox number at 390 px (D37) | PASSED | mailbox column 56/56, row 265/265, no clipping |
| TC-01 | PSM-12419 High | Status column on Upload By Customer | PASSED | Header Mailbox / Customer / Status; Closed pills visible; Active "(A) LLC" has an empty cell |
| TC-03 | PSM-12419 High | Active / Suspended show no label | PASSED | Suspended 21122 and Active 22987 / 22850 / 37809 have no label (no Payment Issue account on stage, that status not checked) |
| TC-05 | PSM-12419 High | Closed label in the Flagged dropdown | PASSED | 29590: "`Nicola Tewhare" + "Tewhare Publishing" show red Closed |
| TC-06 | PSM-12419 High | Closed label on Returned assignment | BLOCKED | Returned tab empty on stage ("No Results.", badge 0); no operator way to create a Returned item |
| TC-07 | PSM-12419 High | Same Closed status on every recipient of a mailbox | PASSED | 33103: all 9 recipients Closed (grid + Pending dropdown) |
| TC-12 | PSM-12419 High | Results A→Z whatever the status | PASSED | "pay": grid and dropdown in the same A→Z order, Active BOOSTPAY LLC mixed with Closed |
| TC-13 | PSM-12419 High | Two Closed accounts sharing a number, A→Z | PASSED | 10043: Luxega + Nam Pham (64215) and Ryan Downing (10043), all Closed, A→Z |
| TC-14 | PSM-12419 High | Active + Closed sharing a number | PASSED | 37809: Carl Smith (Active, no label) + Stuart McLeod (Closed) |
| TC-17 | PSM-12419 High | Find Closed recipient by name (Upload By Customer) | PASSED | "Tewhare" → 3 Closed rows; clearing restores the default list |
| TC-19 | PSM-12419 High | Find Closed recipient by name (Pending) | PASSED | Same 3 Closed rows in the Pending popup |
| TC-21 | PSM-12419 High | Find Closed by name and number (Flagged) | PASSED | Name (3 rows) and 29590 (2 rows) both list the Closed recipient |
| TC-22 | PSM-12419 High | Find Closed on Returned assignment | BLOCKED | Returned tab empty on stage |
| TC-26 | PSM-12419 High | Assign a Flagged item to a Closed recipient | PASSED | Toast "Mail assigned to Rajaan Bey - 83819."; complete-assign 200; Closed label only in the dropdown list (user decision: expected) |
| TC-27 | PSM-12419 High | Assign a Returned item to a Closed recipient | BLOCKED | Returned tab empty on stage |
| TC-37 | PSM-12419 High | Active account with this store mailbox closed: no Closed label | PASSED | Transferred 27293 Keith Turner not listed (grid + dropdown), so no label |
| TC-29 | PSM-12419 High | Assigned item is a normal item, no recycle request | PASSED | 26098 Mail ID 5290291: history Uploaded → Assign Pending → Assigned; no Discard/Recycle |
| TC-40 | PSM-12419 High | Account deleted between search and assign | BLOCKED | Search part passes (15318 / 15541 "No Results."); race needs an irreversible delete (not approved) |
| TC-41 | PSM-12419 High | Account stays Closed when assignment fails | PASSED | Mocked 500 → "Mail could not be assigned. Please try again later.", item Pending, 24888 still Closed |
| TC-42 | PSM-12419 High | Items assigned while Closed show in the Inbox after reopen | PASSED | Reopen 422 (email "patrick.apowell1992") → after the 422 the Manager Reopen dialog unlocks Email; set patrick.apowell1992@softxpertdev.com → 200. Mailbox Inbox shows Mail IDs 5290291 + 5290531 (assigned while Closed) with the older mail; closed again 12:45:57. Note: reopened status is Suspended, not Active (question Q2) |
| TC-48 | PSM-12419 High | Upload By Customer without session → login | PASSED | Login page, no data; back to login after logout |
| TC-49 | PSM-12419 High | Assign Mail without session → login | PASSED | Login page, no data; back to login after logout |
| TC-50 | PSM-12419 High | Session expires with the assign popup open | PASSED | Logout in another tab → popup tab goes to login, item stays Pending (server 401 not observable) |
| TC-52 | PSM-12419 High | Operator without permission | BLOCKED | Store 6 has only Admin / Operator roles, no permission settings; no restricted operator can exist on stage |
| TC-53 | PSM-12419 High | Operator role assigns to Closed without extra permission | PASSED | Operator-role denize@: 26098 shows Closed; assign → complete-assign 200 (Mail ID 5290531) |
| TC-54 | PSM-12419 High | Closed recipients of another store not listed | PASSED | Thornhill Closed 880 "Roby Stransky" not listed for Anaheim (grid + popup) |
| 37-TC-09 | PSM-12437 High | New Items shown separately from Total | PASSED | 21615: Total 14, New 1 in separate columns |
| 37-TC-10 | PSM-12437 High | Total = before closing + after closing | PASSED | 21615: 14 = 13 + 1; New ≤ Total for 29780 / 16299 / 55283 |
| 37-TC-14 | PSM-12437 High | Items before the closing date not counted | PASSED | 21615 closed 2024-08-10: 13 older items not counted, only 6349363 (after closing) = New 1 |
| 37-TC-16 | PSM-12437 High | Cancel Discard leaves counts unchanged | PASSED | Cancel → no POST, 14 / 1 after refresh |
| 37-TC-17 | PSM-12437 High | Discard Selected for 2 accounts | PASSED | recycle-account-items [105029, 201624] → 200, toast "Discarded Successfully", both rows gone |
| 37-TC-18 | PSM-12437 High | Discarded items no longer counted | PASSED | 29780 after discard + 1 new assignment: Total 1, New 1 |
| 37-TC-19 | PSM-12437 High | Discard recycles only the logged-in store | PASSED | Discard operations 21742255 / 21742254 created with service_site_id 101 ("Discard - Completed") |
| 37-TC-27 | PSM-12437 High | Search by mailbox shows correct counts | PASSED | 21615 → 1 row 14 / 1; clear → all 91 rows, default sort |
| 37-TC-32 | PSM-12437 High | Multi-store account counts this store only | BLOCKED | Multi-store Closed 10465 (stores 6 / 639 / 649) listed once (1 / 0), but the other stores' items cannot be seen (no stage DB; Manager item download 404) |
| 37-TC-33 | PSM-12437 High | Discard on multi-store recycles this store only | BLOCKED | Same as TC-32: other-store items not visible, so "other store untouched" cannot be checked |
| 37-TC-34 | PSM-12437 High | Report without login → login | PASSED | Redirect to Operator Login, no data |
| 37-TC-35 | PSM-12437 High | Expired session → login on next action | PASSED | Invalid token → 404 (accepted) → login page; no-token API → 401 |
| 37-TC-37 | PSM-12437 High | Only own store closed accounts | BLOCKED | Other-store Closed 5014 (instore 1496) not listed and API returns 0 rows, but its item count cannot be confirmed (no stage DB), so the "has items" filter may explain it |
| 37-TC-38 | PSM-12437 High | Mailbox session cannot open the report | PASSED | tj@ Mailbox session → Operator Login; Mailbox token on report + discard API → 403 |
| 37-TC-65 | PSM-12437 High | Count restarts after reopen + re-close | PASSED | 55283: New 1 / Total 4 while Closed; reopen 422 (email "drgoodlock") → email set to drgoodlock@softxpertdev.com via reopen-account 200 (Suspended); re-close → row hidden (close recycled the 4 items, Total 0), as expected (case updated 2026-11-08) |
| 37-TC-66 | PSM-12437 High | After re-close only items after the latest closing count | PASSED | New item on re-closed 55283: Closing Date 2026-11-08 12:27:02, Total 1 / New 1 (TC-65 item not counted) |
| TC-65 | PSM-12419 High | Closed & Deleted mailboxes 15541, 15318, 44828, 41251 with filter [1,0 | PASSED | Closed & Deleted mailboxes 15541, 15318, 44828, 41251 with filter [1,0,2,3] → 0 rows |
| TC-67 | PSM-12419 High | default filter | PASSED | default filter → 200, 0 rows |
| TC-68 | PSM-12419 High | mobile header, default filter | PASSED | mobile header, default filter → 410, Closed rows 0 |
| TC-71 | PSM-12419 High | 24888 after 3 assignments: account_status 0, closed_at 2022-10-24 12:0 | PASSED | 24888 after 3 assignments: account_status 0, closed_at 2022-10-24 12:09:03 (unchanged 2022-10-24) |
| TC-73 | PSM-12419 High | Anaheim operator lists site 1634 | PASSED | Anaheim operator lists site 1634 → 403, rows 0 |
| TC-74 | PSM-12419 High | no token | PASSED | no token → 401 |
| TC-75 | PSM-12419 High | invalid token | FAILED | invalid token → 404 {"status":0,"errors":[{"code":12,"msg":"Invalid token","uuid — known, accepted on PSM-12088 |
| TC-76 | PSM-12419 High | Mailbox token: search | PASSED | Mailbox token: search → 404, complete-assign → 403 |
| 37-TC-46 | PSM-12437 High | sort_by=183 asc | PASSED | sort_by=183 asc → 200, first values 0,0,0,0,0,0 |
| 37-TC-47 | PSM-12437 High | sort_by=183 desc | PASSED | sort_by=183 desc → 200, first values 22,3,3,2,2,2 |
| 37-TC-48 | PSM-12437 High | 20 rows, new > items: 0 | PASSED | 20 rows, new > items: 0 |
| 37-TC-50 | PSM-12437 High | no token | PASSED | no token → 401 |
| 37-TC-51 | PSM-12437 High | Mailbox token | PASSED | Mailbox token → 403 |
| 37-TC-52 | PSM-12437 High | other store site 1634 | PASSED | other store site 1634 → 403, rows 0 |
| 37-TC-54 | PSM-12437 High | Discard request recycles this store and counts become 0 | PASSED | POST recycle-account-items {"account_ids":[105029,201624]} → 200, accounts leave the list (TC-17) |
| 37-TC-67 | PSM-12437 High | Count 0 right after re-close | PASSED | 55283 right after re-close: 0 new items, row not returned until the next assignment (TC-66) |

## Defects
None new. Known: TC-75 invalid token → 404 "Invalid token" (accepted on PSM-12088); PSM-12636 still reproduces. Fixed bugs holding: PSM-12603, PSM-12630, D37.

## Questions
- Decision (PSM-12437 TC-65): closing again recycles the remaining items, so Total 0 and the row hidden is expected; TC-65 step 11 updated.
- Decision (PSM-12419 TC-42): Suspended status after reopen is ignored.
- TC-26: Closed label only in the dropdown list, not in the selected field — expected (user decision 2026-11-05).
- TC-37 / TC-14: substitute stage data (Transferred 27293; shared mailbox 37809).

## Data changed on stage
- Passwords: anaheim-admin@ (op 188), denize@ (op 5425, Operator role); tj@ / support@ emails + passwords.
- Assigned items: 24888, 17733, 15448, 22446, 22850 (smoke); 83819 (Flagged); 26098 ×2, 24888 (s5); 21615, 29780 ×2, 16299, 55283 ×2 (s6).
- Discarded: 22446; 29780 + 16299 (Discard Selected).
- 55283: owner email "drgoodlock" → "drgoodlock@softxpertdev.com", reopened (Suspended) and closed again 12:27:02 (close recycled its 4 items).
- 26098 (account 238938): owner email "patrick.apowell1992" → "patrick.apowell1992@softxpertdev.com", password set, reopened 12:43:21 (Suspended) and closed again 12:45:57 (close recycled its items).
- Leftover Pending cards: items 6349360–6349362, 6349367.
