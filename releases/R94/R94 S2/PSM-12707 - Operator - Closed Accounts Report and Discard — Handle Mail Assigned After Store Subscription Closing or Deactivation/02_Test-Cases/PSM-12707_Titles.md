# PSM-12707 — Proposed test case titles (for approval)

Component: **Closed Accounts Report** (Operator → Reports → Closed Accounts). Priorities: High / Normal / Low (Zephyr PSM).
Requirement IDs: story AC-01…AC-19 and BR-00…BR-05 (gap analysis section 1); accepted answers AC-G01…AC-G13 (gap analysis sections 7); implied REQ-01…REQ-03.

| ID | Source | Requirement |
|---|---|---|
| AC-G01 | Q1 | Rows for Closed / Deactivated / Unsubscribed subscriptions; Transferred, Suspended subscriptions and Closed & Deleted accounts are not listed |
| AC-G02 | Q2 | Closing Date and count use the FIRST unsubscribe/deactivate/close date; a later account closure changes neither |
| AC-G03 | Q3 | Discard recycles all remaining items of that subscription; items already with a Discard request are skipped; active subscriptions are untouched |
| AC-G04 | Q4 | Discards are recorded in the activity log |
| AC-G05 | Q5 | Admin and Operator roles, and a Manager through Remote Login, can discard |
| AC-G06 | Q6 | No fee / no plan allowance; notifications as today |
| AC-G07 | Q7 | Items counted until their Discard is completed |
| AC-G08 | Q8 | No row for an Active or Suspended subscription (row leaves on reactivation) |
| AC-G09 | Q9 | Count restarts on every re-closure; automatic Discards only for customer unsubscribe/close; pending Discards not cancelled by a closure |
| AC-G10 | Q10 | No UI change |
| AC-G11 | Q11 | Second Discard / locked items: same as current behavior |
| AC-G12 | Q12 | Payment Issue accounts behave like Suspended |
| AC-G13 | Q13 | Released mailbox number: active holder → only the closed row; two closed subscriptions → both rows |
| AC-20 | Story 2026-11-11 | Mail Items includes items preserved by a Manager/Operator closure plus items assigned after closing |
| AC-21 | Story 2026-11-11 | A pending account-closure request does not add the account before the closure succeeds |
| AC-22 | Story 2026-11-11 + tester | Web and Mobile Operator: the mobile app total items count includes preserved and new items (no New column in the app) |
| AC-23 | Story 2026-11-11 | Discard sets items directly to Discard Completed without Discard requests |
| BR-06 | Story 2026-11-11 | Manager/Operator closure preserves item statuses without automatic Discard requests |
| REQ-01 | Live app | A blocked operator cannot discard ("Your operator account is blocked. You cannot discard mail items.") |
| REQ-02 | CLAUDE.md | No/expired session → 401 and redirect to login |
| REQ-03 | CLAUDE.md | Responsive and mobile layout of the report |

## Approved titles (2026-11-12; DB added; N1–N5 + Operator mobile app added after the story update; source of truth = PSM-12707_cases.json)
| TC | Title | Covers | Priority |
|---|---|---|---|
| TC-01 | [Operator][Functional] check that operator should see a Closed Accounts row for a store subscription deactivated by the customer on an Active account | AC-01, BR-00, AC-G01 | High |
| TC-02 | [Operator][Functional] check that operator should see a Closed Accounts row for an Unsubscribed store subscription on an Active account | AC-01, AC-G01 | High |
| TC-03 | [Operator][Functional] check that operator should see a Closed Accounts row for a store subscription closed by the operator on a Suspended account | AC-01, AC-G01 | High |
| TC-04 | [Operator][Functional] check that operator should see a Closed Accounts row for a deactivated store subscription on a Payment Issue account | AC-G12 | Normal |
| TC-05 | [Operator][Functional] check that operator should still see Closed accounts in the Closed Accounts report as before | AC-01, AC-12 | High |
| TC-06 | [Operator][Functional] check that operator should not see a Closed Accounts row for a Transferred store subscription | AC-G01 | Normal |
| TC-07 | [Operator][Functional] check that operator should not see a Closed Accounts row for a Suspended (not closed) store subscription | AC-G01, AC-G08 | Normal |
| TC-08 | [Operator][Functional] check that operator should not see a Closed Accounts row for a Closed & Deleted account | AC-G01 | Normal |
| TC-09 | [Operator][Functional] check that operator should see only the logged-in store's items and counts for a multi-store account | AC-02, AC-14 | High |
| TC-10 | [Operator][Functional] check that the system should include items assigned after deactivation in the Mail Items total | AC-03 | High |
| TC-11 | [Operator][Functional] check that the system should count only items assigned after the subscription's closing/deactivation date | AC-04 | High |
| TC-12 | [Operator][Functional] check that the system should keep the first deactivation date as Closing Date when the account is closed later | AC-G02 | High |
| TC-13 | [Operator][Functional] check that the system should not count an item assigned just before the deactivation time and should count one assigned just after | AC-04 | Normal |
| TC-14 | [Operator][Functional] check that the system should increase the count when an item is assigned through Upload By Customer, Assign Pending, Assign Flagged and Returned Mail | AC-05 | High |
| TC-15 | [Operator][Functional] check that the system should keep counting an item with a pending customer Discard request and drop it when the Discard is completed | AC-05, AC-G07 | High |
| TC-16 | [Operator][Functional] check that the system should decrease the count when an item is returned to the mailroom | AC-05 | Normal |
| TC-17 | [Operator][Functional] check that the system should decrease the count when an item is reassigned to another customer | AC-05 | Normal |
| TC-18 | [Operator][Functional] check that the system should display 0 when no qualifying items remain | AC-06 | Normal |
| TC-19 | [Operator][Functional] check that operator should not be able to click the count when it is 0 or greater than 0 | AC-07, AC-G10 | Normal |
| TC-20 | [Operator][Functional] check that operator should identify rows with new items and reach Discard without clicking the count | AC-08 | Normal |
| TC-21 | [Operator][Functional] check that operator should sort New Items After Closing ascending from lowest to highest across all pages | AC-10 | Normal |
| TC-22 | [Operator][Functional] check that operator should sort New Items After Closing descending from highest to lowest across all pages | AC-10 | Normal |
| TC-23 | [Operator][Functional] check that the system should keep the default Closing Date sort on opening and after leaving and returning | AC-11 | Normal |
| TC-24 | [Operator][Functional] check that operator should use search, pagination, selection and other columns' sorting with the new rows | AC-12 | Normal |
| TC-25 | [Operator][Functional] check that operator should find only the closed row when searching a released mailbox number now held by an active customer | AC-G13 | Normal |
| TC-26 | [Operator][Functional] check that operator should find both rows when searching a mailbox number held by two closed subscriptions | AC-G13 | Low |
| TC-27 | [Operator][Functional] check that operator should discard all remaining items of a deactivated subscription on an Active account and they should be Recycle Complete at once | AC-13, AC-G03 | High |
| TC-28 | [Operator][Functional] check that operator should discard the items of a closed subscription on a Suspended account | AC-13 | High |
| TC-29 | [Operator][Functional] check that operator should discard the items of a Closed account as before | AC-13, AC-15 | High |
| TC-30 | [Operator][Functional] check that operator should discard several rows of mixed account statuses with Discard Selected | AC-12, AC-15 | Normal |
| TC-31 | [Operator][Functional] check that the system should not touch items of the account's active subscriptions when a deactivated subscription is discarded | AC-14, AC-G03 | High |
| TC-32 | [Operator][Functional] check that the system should not create a second Discard request for items that already have one | AC-G03, BR-05 | High |
| TC-33 | [Operator][Functional] check that operator should see the current Discard confirmation and nothing should be created on Cancel | AC-15 | Normal |
| TC-34 | [Operator][Functional] check that the system should not reactivate the subscription or change the account status after Discard Completed | AC-16 | High |
| TC-35 | [Operator][Functional] check that the system should not charge a fee or use plan allowance for a Discard on an Active account | AC-G06 | High |
| TC-36 | [Operator][Functional] check that the system should send only the store "New Operation(s) Requested!" email and no customer email or push for a Discard on an Active account | AC-G06 | Normal |
| TC-37 | [Operator][Functional] check that a blocked operator should not be able to discard and should see the blocked message | REQ-01 | Normal |
| TC-38 | [Operator][Functional] check that the system should remove the row when the subscription is reactivated | AC-G08 | High |
| TC-39 | [Operator][Functional] check that the system should keep a pending customer Discard request when the subscription is reactivated | BR-02, AC-17 | High |
| TC-40 | [Operator][Functional] check that the system should complete an in-progress customer Discard request when the subscription is reactivated | BR-03, AC-17 | Normal |
| TC-41 | [Operator][Functional] check that the system should not restore a Discard Completed item when the subscription is reactivated | BR-04, AC-17 | High |
| TC-42 | [Operator][Functional] check that the system should reset the count and create automatic Discard requests when the customer deactivates again | BR-01, BR-05, AC-09, AC-G09 | High |
| TC-43 | [Operator][Functional] check that the system should reset the count without automatic Discard requests when the operator closes the subscription again | AC-G09 | High |
| TC-44 | [Operator][Functional] check that the system should reset the count without automatic Discard requests when a Manager or the automatic job closes the subscription again | AC-G09 | Normal |
| TC-45 | [Operator][Functional] check that the system should not cancel pending Discard requests when the subscription is closed again | AC-G09 | High |
| TC-46 | [Operator][Functional] check that the system should not delete items or change their statuses when the subscription is closed again | AC-09 | Normal |
| TC-47 | [Operator][Functional] check that the system should reject a second operator's Discard on an already discarded row with "Recycle not allowed for account" | AC-18, AC-G11 | High |
| TC-48 | [Operator][Functional] check that operator should not process a customer Discard request locked by another operator | AC-18 | Normal |
| TC-49 | [Operator][Functional] check that the system should record an operator's Discard in the activity log and the action log | AC-19, AC-G04 | Normal |
| TC-50 | [Operator][Functional] check that the system should record a Manager's Discard through Remote Login in the activity log and the action log | AC-19, AC-G04, AC-G05 | Normal |
| TC-51 | [Operator][Authorization] check that an operator with the Operator role should discard from the Closed Accounts report | AC-G05 | High |
| TC-52 | [Operator][Authorization] check that an authorised Manager should view the report and discard through Remote Login | AC-G05 | Normal |
| TC-53 | [Operator][Authentication] check that the system should redirect to login when the session expires before Discard | REQ-02 | Normal |
| TC-54 | [Operator][Authentication] check that the system should redirect to login when the report URL is opened without logging in | REQ-02 | Normal |
| TC-55 | [Operator][API] check that the system should return rows for closed, deactivated and unsubscribed subscriptions of Active, Suspended and Closed accounts | AC-01, AC-04, AC-G01 | High |
| TC-56 | [Operator][API] check that the system should sort by New Items After Closing (sort_by=183) ascending and descending | AC-10 | Normal |
| TC-57 | [Operator][API] check that the system should create Recycle requests only for the deactivated subscription's items of an Active account | AC-G03 | High |
| TC-58 | [Operator][API] check that the system should reject Discard for an account with only active subscriptions at the store | AC-G03, AC-G08 | High |
| TC-59 | [Operator][API] check that the system should reject Discard for another store's account | AC-14 | High |
| TC-60 | [Operator][API] check that the system should return 401 without a token and reject a customer token | REQ-02 | High |
| TC-61 | [Operator][API] check that the system should not create duplicate Recycle requests when Discard is sent twice | AC-G03, AC-G11 | High |
| TC-62 | [Operator][API] check that the system should return 422 for invalid sort_by and account_ids | REQ-02 | Low |
| TC-63 | [Operator][Figma] check that the system should keep the Closed Accounts layout and labels unchanged | AC-G10 | Low |
| TC-64 | [Operator][Responsiveness] check that the system should display the report correctly at 1440, 1024 and 768 px | REQ-03 | Low |
| TC-65 | [Operator][Mobile view] check that the system should show the count and Discard on the mobile report cards | REQ-03 | Low |
| TC-66 | [Operator][DB] check that the shown count should equal the items assigned after the subscription deactivated_at that are not trashed or deleted | AC-04, AC-G02 | High |
| TC-67 | [Operator][DB] check that the subscription deactivated_at should keep the first closing date after the account is closed | AC-G02 | High |
| TC-68 | [Operator][DB] check that a report Discard should store each item as Recycle Complete with the operator and no duplicate operation | AC-G03, AC-G11 | High |
| TC-69 | [Operator][DB] check that a Discard should not change the subscription or account status | AC-16 | Normal |
| TC-70 | [Operator][DB] check that every Discard should write action_log rows 40 and 41 with the actor | AC-19, AC-G04 | Normal |
| TC-71 | [Operator][Functional] check that operator should see preserved items in Mail Items with New Items After Closing 0 after the operator closes an account | AC-20, BR-06 | High |
| TC-72 | [Operator][Functional] check that operator should see preserved items in Mail Items with New Items After Closing 0 after the operator closes a store subscription of an Active account | AC-20, BR-06 | High |
| TC-73 | [Operator][Functional] check that operator should see preserved items in Mail Items with New Items After Closing 0 after a Manager closes the account | AC-20, BR-06 | Normal |
| TC-74 | [Operator][Functional] check that the system should not list an active account with a pending close request until the closure succeeds | AC-21 | High |
| TC-75 | [Operator][Functional] check that operator should discard preserved items directly to Discard Completed without submitting Discard requests | AC-23, AC-G03 | High |
| TC-76 | [Operator][Mobile view] check that the Operator mobile app should count preserved items and items assigned after closing in the total items count | AC-22 | High |

**Baseline (gap analysis section 8):** a report Discard is completed at once (Recycle Complete), so Pending / In Progress / lock cases use customer automatic Discard requests.
**Account 726680 (monatest6@) is not used** (another QA's data, user 2026-11-12).
