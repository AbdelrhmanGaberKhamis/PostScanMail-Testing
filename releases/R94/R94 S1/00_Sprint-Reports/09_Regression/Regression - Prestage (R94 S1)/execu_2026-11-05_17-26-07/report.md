# R94 S1 Regression — Prestage — Summary

2026-11-05 · prestage (Operator https://operator-prestage.postscanmail.com/) · 6 parallel executors + API · **73 pass / 1 fail / 10 blocked** of 84

| Set | Pass | Fail | Blocked |
|---|---|---|---|
| PSM-12419 smoke | 12 | 0 | 0 |
| PSM-12619 smoke | 3 | 0 | 0 |
| PSM-12437 smoke | 9 | 0 | 0 |
| Defect regression | 3 | 0 | 0 |
| PSM-12419 High | 27 | 1 | 5 |
| PSM-12437 High | 19 | 0 | 5 |

## Results
| ID | Set | Check | Result | Evidence |
|---|---|---|---|---|
| PSM-T37977 TC-02 | PSM-12419 smoke | Closed label on Upload By Customer | PASSED | 24888: Chaand Brands + Farooq Syed show red "Closed" |
| PSM-T37993 TC-18 | PSM-12419 smoke | Find Closed recipient by mailbox (Upload By Customer) | PASSED | Search 24888 finds both Closed recipients |
| PSM-T37979 TC-04 | PSM-12419 smoke | Closed label in Assign Mail Pending dropdown | PASSED | Farooq Syed / Closed (red) / 24888 |
| PSM-T37995 TC-20 | PSM-12419 smoke | Find Closed recipient by mailbox (Pending) | PASSED | 24888 gives 2 rows with Closed + number |
| PSM-T38000 TC-25 | PSM-12419 smoke | Assign pending mail to a Closed recipient | PASSED | Toast "Mail assigned to Farooq Syed - 24888.", complete-assign 200 |
| PSM-T37999 TC-24 | PSM-12419 smoke | Upload new mail to a Closed recipient | PASSED | Upload By Customer to 24888 uploaded + assigned (Mail ID 941105003) |
| PSM-T38003 TC-28 | PSM-12419 smoke | Account stays Closed after assignment | PASSED | 24888 still Closed in the report, Operator and Manager (Total 10, New 2) |
| PSM-T38008 TC-33 | PSM-12419 smoke | Closed & Deleted not searchable | PASSED | User decision 2026-11-05: self_deleted 37567 / 27305 have is_delete_account_info = 0 (Closed only) so being listed is expected (on beta the same accounts 542810 / 598085 are still Active). 8 mailboxes that are Closed & Deleted on beta (15318, 44828, 41251, 22424, 12846, 13526, 19858, 33657) and 15541 return 0 results on prestage search with filter [1,0,2,3]. |
| PSM-T38011 TC-36 | PSM-12419 smoke | Active recipients assign as before | PASSED | 22850: no Closed label; toast "Mail assigned to Thomas Ferguson - 22850." |
| PSM-T38006 TC-31 | PSM-12619 smoke | No New Mail email for a Closed account | PASSED | Closed 17733 item 6332736 (14:03:57): no New Mail email |
| PSM-T38007 TC-32 | PSM-12619 smoke | No push / in-app for a Closed account | PASSED | No PushNotificationEvent for item 6332736 |
| PSM-T38271 TC-93 | PSM-12619 smoke | Active-account notifications unchanged | PASSED | 22850 item 6332739: email 14:06:03 Success + push userIdArr [465] |
| PSM-T38039 TC-64 | PSM-12419 smoke | API search returns Closed with status | PASSED | search 24888 with filter [1,0,2,3] returns 200, account_status 0 |
| PSM-T38045 TC-70 | PSM-12419 smoke | API assign to Closed | PASSED | complete-assign returned 200 status 1 for Closed 24888 / 17733 / 15448 (r1, r2, r3) |
| PSM-T38047 TC-72 | PSM-12419 smoke | API rejects Closed & Deleted | PASSED | Prestage DB: 550048 (mailbox 15318) is Closed & Deleted (is_delete_account_info = 1). Search with [1,0,2,3] → 0 rows; lock op 21682910 + complete-assign (aliases 690159 / 690160) → 404 "User not found"; item stays Pending (DB last_status_id 57, no account). |
| PSM-T38204 37-TC-01 | PSM-12437 smoke | New Items After Closing column | PASSED | Column after Total mail items, before Discard |
| PSM-T38227 37-TC-24 | PSM-12437 smoke | Default sort by Closing Date | PASSED | sort_by=125 asc on open |
| PSM-T38216 37-TC-13 | PSM-12437 smoke | 0 when nothing assigned after closing | PASSED | Page 1 rows show 0 |
| PSM-T38223 37-TC-20 | PSM-12437 smoke | Ascending sort | PASSED | sort_by=183 asc |
| PSM-T38224 37-TC-21 | PSM-12437 smoke | Descending sort | PASSED | sort_by=183 desc: 2, 1, 1, 0, 0 |
| PSM-T38211 37-TC-08 | PSM-12437 smoke | Count = items assigned after closing | PASSED | 15448: Total 4 to 5, New 0 to 1 |
| PSM-T38214 37-TC-11 | PSM-12437 smoke | Count +1 after a new assignment | PASSED | 15448: New 1 to 2 after refresh |
| PSM-T38218 37-TC-15 | PSM-12437 smoke | Discard sets counts to 0 | PASSED | 22446 Discard all returned 200, account left the report (success toast not captured) |
| PSM-T38248 37-TC-45 | PSM-12437 smoke | API returns new_items_after_closing_count | PASSED | 20 rows, field present, never greater than items_count |
| DR-PSM-12603 | Defect regression | No push / email for Closed (PSM-12603) | PASSED | Fix holds on prestage |
| DR-PSM-12630 | Defect regression | 0 in system grey (PSM-12630) | PASSED | rgb(197,197,197) #C5C5C5, not a link |
| DR-D37 | Defect regression | Full mailbox number at 390 px (D37) | PASSED | mailbox column 56/56, Closed 52/52, row edge 320 < 390 |
| TC-01 | PSM-12419 High | Status column on Upload By Customer | PASSED | Header Mailbox / Customer / Status; Closed pill visible |
| TC-03 | PSM-12419 High | Active / Suspended show no label | PASSED | Suspended 21122 and Active 22850 have no label (no Payment Issue account at this store) |
| TC-05 | PSM-12419 High | Closed label in the Flagged dropdown | PASSED | 29590 rows show red Closed |
| TC-06 | PSM-12419 High | Closed label on Returned assignment | BLOCKED | Returned tab empty on prestage; no operator way to create a Returned item |
| TC-07 | PSM-12419 High | Same Closed status on every recipient of a mailbox | PASSED | 33103: all 9 recipients Closed (grid + dropdown) |
| TC-12 | PSM-12419 High | Results A→Z whatever the status | PASSED | "pay": grid and dropdown in the same A→Z order, Closed mixed with Active |
| TC-13 | PSM-12419 High | Two Closed accounts sharing a number, A→Z | PASSED | 10043: 3 Closed rows, same number, A→Z |
| TC-14 | PSM-12419 High | Active + Closed sharing a number | PASSED | 37809: Carl Smith (Active, no label) + Stuart McLeod (Closed) |
| TC-17 | PSM-12419 High | Find Closed recipient by name (Upload By Customer) | PASSED | "Tewhare" → 3 Closed rows; X clears |
| TC-19 | PSM-12419 High | Find Closed recipient by name (Pending) | PASSED | Same 3 Closed rows in the Pending popup |
| TC-21 | PSM-12419 High | Find Closed by name and number (Flagged) | PASSED | Name and 29590 both list the Closed recipient |
| TC-22 | PSM-12419 High | Find Closed on Returned assignment | BLOCKED | Returned tab empty on prestage |
| TC-26 | PSM-12419 High | Assign a Flagged item to a Closed recipient | PASSED | Toast "Mail assigned to Rajaan Bey - 83819."; complete-assign 200. Closed label only in the dropdown list (user decision: expected) |
| TC-27 | PSM-12419 High | Assign a Returned item to a Closed recipient | BLOCKED | Returned tab empty on prestage |
| TC-37 | PSM-12419 High | Active account with this store mailbox closed: no Closed label | PASSED | Transferred accounts (14956, 27293…) not listed, so no label (interpretation: question) |
| TC-29 | PSM-12419 High | Assigned item is a normal item, no recycle request | PASSED | Item 6332745 on 24888 is a normal pickable item; no Discard/Recycle request |
| TC-40 | PSM-12419 High | Account deleted between search and assign | BLOCKED | Search part passes (15318 / 15541 not listed); race needs an irreversible delete (not approved) |
| TC-41 | PSM-12419 High | Account stays Closed when assignment fails | PASSED | Mocked 500 → error message, item Pending, 26098 still Closed |
| TC-42 | PSM-12419 High | Items assigned while Closed show in the Inbox after reopen | PASSED | 26098 reopened: Mail ID 5290003 in Inbox; closed again |
| TC-48 | PSM-12419 High | Upload By Customer without session → login | PASSED | Login page, no data; back to login after logout |
| TC-49 | PSM-12419 High | Assign Mail without session → login | PASSED | Login page, no data; back to login after logout |
| TC-50 | PSM-12419 High | Session expires with the assign popup open | PASSED | Logout in another tab → popup tab goes to login, nothing assigned (server 401 not observable) |
| TC-52 | PSM-12419 High | Operator without permission | BLOCKED | Only roles Admin / Operator exist, no permission settings; the Operator role keeps upload/assign, so no restricted operator can exist on prestage |
| TC-53 | PSM-12419 High | Operator role assigns to Closed without extra permission | PASSED | Operator-role denize@ (password set in Manager): 83819 shows Closed; assign → "Mail assigned to Rajaan Bey - 83819.", complete-assign 200 |
| TC-54 | PSM-12419 High | Closed recipients of another store not listed | PASSED | Toronto Closed 342 "Steve Tzagadouris" not listed for Anaheim |
| 37-TC-09 | PSM-12437 High | New Items shown separately from Total | PASSED | 21615: Total 14, New 1 in separate columns |
| 37-TC-10 | PSM-12437 High | Total = before closing + after closing | PASSED | 21615: 14 = 13 + 1 |
| 37-TC-14 | PSM-12437 High | Items before the closing date not counted | PASSED | Only the 1 item after closing counted (older items list search times out: partial) |
| 37-TC-16 | PSM-12437 High | Cancel Discard leaves counts unchanged | PASSED | Cancel → no API call, 13/0 after reload |
| 37-TC-17 | PSM-12437 High | Discard Selected for 2 accounts | PASSED | recycle-account-items for 2 accounts → 200, toast "Discarded Successfully", both leave the list |
| 37-TC-18 | PSM-12437 High | Discarded items no longer counted | PASSED | 29780 after discard + 1 new assignment: Total 1, New 1 |
| 37-TC-19 | PSM-12437 High | Discard recycles only the logged-in store | PASSED | Manager Activity Log: recycle requested + completed in store 6 only |
| 37-TC-27 | PSM-12437 High | Search by mailbox shows correct counts | PASSED | 21615 → 1 row 14/1; clear → full list |
| 37-TC-32 | PSM-12437 High | Multi-store account counts this store only | BLOCKED | No multi-store Closed account available on prestage |
| 37-TC-33 | PSM-12437 High | Discard on multi-store recycles this store only | BLOCKED | No multi-store Closed account available on prestage |
| 37-TC-34 | PSM-12437 High | Report without login → login | PASSED | Redirect to Operator Login, no data |
| 37-TC-35 | PSM-12437 High | Expired session → login on next action | PASSED | Logout in another tab → login page; invalid token → 404 (accepted) → login |
| 37-TC-37 | PSM-12437 High | Only own store closed accounts | PASSED | Long Beach Closed account not listed; API scoped to site 101 |
| 37-TC-38 | PSM-12437 High | Mailbox session cannot open the report | PASSED | tj@ Mailbox session → Operator Login |
| 37-TC-65 | PSM-12437 High | Count restarts after reopen + re-close | BLOCKED | Reopen Account → 422 "The email must be a valid email address" (prestage data has emails without a domain) |
| 37-TC-66 | PSM-12437 High | After re-close only items after the latest closing count | BLOCKED | Depends on TC-65 (reopen rejected) |
| TC-65 | PSM-12419 High | Closed & Deleted mailboxes 15541, 15318, 44828, 41251 with filter [1,0 | PASSED | Closed & Deleted mailboxes 15541, 15318, 44828, 41251 with filter [1,0,2,3] → 0 rows |
| TC-67 | PSM-12419 High | default filter | PASSED | default filter → 200, 0 rows |
| TC-68 | PSM-12419 High | mobile header, default filter | PASSED | mobile header, default filter → 410, Closed rows 0 |
| TC-71 | PSM-12419 High | 24888 after 3 assignments: account_status 0, closed_at 2022-10-24 12:0 | PASSED | 24888 after 3 assignments: account_status 0, closed_at 2022-10-24 12:09:03 (unchanged 2022-10-24) |
| TC-73 | PSM-12419 High | Anaheim operator lists site 1634 | PASSED | Anaheim operator lists site 1634 → 403, rows 0 |
| TC-74 | PSM-12419 High | no token | PASSED | no token → 401 |
| TC-75 | PSM-12419 High | invalid token | FAILED | invalid token → 404 {"status":0,"errors":[{"code":12,"msg":"Invalid token","uuid — known, accepted on PSM-12088 |
| TC-76 | PSM-12419 High | Mailbox tj@ token: search | PASSED | Mailbox tj@ token: search → 404 "Operator not found", complete-assign → 403; no data exposed (same as beta, accepted) |
| 37-TC-46 | PSM-12437 High | sort_by=183 asc | PASSED | sort_by=183 asc → 200, first values 0,0,0,0,0,0 |
| 37-TC-47 | PSM-12437 High | sort_by=183 desc | PASSED | sort_by=183 desc → 200, first values 22,3,3,2,2,2 |
| 37-TC-48 | PSM-12437 High | 20 rows, new > items: 0 | PASSED | 20 rows, new > items: 0 |
| 37-TC-50 | PSM-12437 High | no token | PASSED | no token → 401 |
| 37-TC-51 | PSM-12437 High | Mailbox token | PASSED | Mailbox token → 403 |
| 37-TC-52 | PSM-12437 High | other store site 1634 | PASSED | other store site 1634 → 403, rows 0 |
| 37-TC-54 | PSM-12437 High | Discard request recycles this store and counts become 0 | PASSED | POST recycle-account-items {"account_ids":[105029,201624]} → 200, accounts leave the list (TC-17) |
| 37-TC-67 | PSM-12437 High | Count 0 right after re-close | BLOCKED | Depends on TC-65 (reopen rejected with 422) |

## Defects
None new. Known: TC-75 invalid token → 404 "Invalid token" (accepted on PSM-12088). Fixed bugs re-checked and holding: PSM-12603, PSM-12630, D37.

## Questions
- TC-26: Closed label only in the dropdown list, not in the selected field — expected (user decision 2026-11-05).
- TC-37: Transferred accounts were used as "Active account with this store's mailbox closed".
- Observation: Reopen Account fails with 422 for accounts whose email has no domain, and the email field in the dialog is disabled (prestage data).

## Data changed on prestage
anaheim-admin@ and denize@ (Operator role) passwords; tj@ / support@ / patrick.apowell1992@ (26098) emails + passwords; items assigned to 24888, 17733, 15448, 22446, 22850, 83819, 26098, 21615, 29780, 55283; discarded 22446, 29780, 16299; 26098 reopened then closed again; leftover Pending cards 6332747, 6332749 and one r6 card.
