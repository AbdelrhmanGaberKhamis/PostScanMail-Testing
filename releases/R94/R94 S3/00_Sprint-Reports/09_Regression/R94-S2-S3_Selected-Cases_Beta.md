# R94 S2 + S3 Regression — Beta — selected cases

## Smoke (49)


**PSM-12534** (7)

| Key | TC title | Priority |
|---|---|---|
| PSM-T38272 | TC-01 [Operator][Functional] check that operator should close an account directly from the customer profile and see "Account [name - mailbox] has been closed." | High |
| PSM-T38273 | TC-02 [Operator][Functional] check that the system should keep items without requests in their current status and create no Recycle request after an operator closure | High |
| PSM-T38279 | TC-08 [Operator][Functional] check that the account should appear in Reports → Closed Accounts only after a successful closure with Total mail items equal to all its items at the store | High |
| PSM-T38283 | TC-12 [Operator][Functional] check that operator should send a close request and see "Your request has been sent successfully." | High |
| PSM-T38285 | TC-14 [Manager][Functional] check that Super Admin should confirm the operator's close request from the customer profile and the account should become Closed | High |
| PSM-T38293 | TC-22 [Operator][Functional] check that operator should discard preserved items from Closed Accounts creating Recycle requests only for that account's items at the operator's store | High |
| PSM-T38317 | TC-45 [Operator][API] check that the system should return 200 success:true for a direct close and keep item statuses | High |

**PSM-12552** (5)

| Key | TC title | Priority |
|---|---|---|
| PSM-T38377 | TC-01 [Mailbox][Functional] check that the system should not send an "AI Summary Ready" push notification when user requests an AI summary on a scanned item | High |
| PSM-T38378 | TC-02 [Mailbox][Functional] check that the system should not create an in-app notification when an AI summary is ready | High |
| PSM-T38384 | TC-08 [Mailbox][Functional] check that the system should still send the "Scan Complete" push and email for an item that gets an automatic AI summary | High |
| PSM-T38385 | TC-09 [Mailbox][Functional] check that the system should still send the "New Mail Delivered" push notification and email | High |
| PSM-T38401 | TC-25 [Mailbox][API] check that the system should return the summary on the item and queue no PushNotificationEvent after an AI summary request | High |

**PSM-12707** (8)

| Key | TC title | Priority |
|---|---|---|
| PSM-T38814 | TC-01 [Operator][Functional] check that operator should see a Closed Accounts row for a store subscription deactivated by the customer on an Active account | High |
| PSM-T38818 | TC-05 [Operator][Functional] check that operator should still see Closed accounts in the Closed Accounts report as before | High |
| PSM-T38823 | TC-10 [Operator][Functional] check that the system should include items assigned after deactivation in the Mail Items total | High |
| PSM-T38824 | TC-11 [Operator][Functional] check that the system should count only items assigned after the subscription's closing/deactivation date | High |
| PSM-T38840 | TC-27 [Operator][Functional] check that operator should discard all remaining items of a deactivated subscription on an Active account and they should be Recycle Complete at once | High |
| PSM-T38842 | TC-29 [Operator][Functional] check that operator should discard the items of a Closed account as before | High |
| PSM-T38851 | TC-38 [Operator][Functional] check that the system should remove the row when the subscription is reactivated | High |
| PSM-T38868 | TC-55 [Operator][API] check that the system should return rows for closed, deactivated and unsubscribed subscriptions of Active, Suspended and Closed accounts | High |

**PSM-12725** (5)

| Key | TC title | Priority |
|---|---|---|
| PSM-T38727 | TC-01 [Mailbox][Functional] check that the system should not accrue storage days or fees on items assigned while the store subscription is Deactivated | High |
| PSM-T38730 | TC-04 [Mailbox][Functional] check that the system should start storage counting on the reactivation date (UTC day 1) for items assigned while the subscription was deactivated | High |
| PSM-T38731 | TC-05 [Mailbox][Functional] check that the system should apply the plan's free storage days in full after reactivation before charging any storage fee | High |
| PSM-T38746 | TC-20 [Mailbox][Functional] check that the system should keep the current storage calculation for items assigned before the subscription was deactivated | High |
| PSM-T38758 | TC-32 [Mailbox][API] check that the system should return storage lines counted from the reactivation date from the current monthly usage endpoint | High |

**PSM-12734** (10)

| Key | TC title | Priority |
|---|---|---|
| PSM-T38408 | TC-01 [Mailbox][UI] check that user should see mail items of a closed/deactivated store subscription in the inbox | High |
| PSM-T38409 | TC-02 [Mailbox][UI] check that user should see the closed address city, state and postal code beside each covered mail item | High |
| PSM-T38412 | TC-05 [Mailbox][UI] check that user should see the Action Not Allowed dialog with the exact title, text and current controls for one covered item | High |
| PSM-T38421 | TC-14 [Mailbox][Functional] check that user should keep all current operations on items of the account's active store subscriptions | High |
| PSM-T38422 | TC-15 [Mailbox][Functional] check that user should not request Open & Scan on a covered mail item | High |
| PSM-T38425 | TC-18 [Mailbox][Functional] check that user should not request Pickup on a covered mail item | High |
| PSM-T38452 | TC-45 [Mailbox][Functional] check that user should regain operations on old items after resubscribing to the address | High |
| PSM-T38473 | TC-65 [Mailbox][API] check that the system should return covered items with their status and closed address in the mail list | High |
| PSM-T38475 | TC-67 [Mailbox][API] check that the system should reject Forward, Pickup, Discard, Shred, Return, Transfer and Consolidate on a covered item with 422 | High |
| PSM-T38890 | TC-79 [Mailbox][Functional] check that user should get only Move, Star, Download and Email as PDF on items assigned before and after a Manager closes one subscription of a multi-address account | High |

**PSM-12561** (4)

| Key | TC title | Priority |
|---|---|---|
| PSM-T38892 | TC-01 [Mailbox][Functional] check that user should see the brand support email in the Registered Agent Email field | High |
| PSM-T38895 | TC-04 [Mailbox][Functional] check that user should see the store support email when the store has no brand store | High |
| PSM-T38900 | TC-09 [Mailbox][UI] check that user should see the Registered Agent name, physical address, phone, annual fees and renewal date unchanged | High |
| PSM-T38909 | TC-18 [Mailbox][API] check that the system should return brand_store.support_email when with_brand_store=1 | High |

**PSM-12773** (6)

| Key | TC title | Priority |
|---|---|---|
| PSM-T38936 | TC-01 [Operator][Functional] check that operator should see the next available mailbox number in Your Address when Sequential is selected and Hide mailbox number is unchecked | High |
| PSM-T38937 | TC-02 [Operator][Functional] check that operator should see the lowest free number inside the range when there are gaps between assigned numbers | High |
| PSM-T38948 | TC-13 [Operator][Functional] check that the system should assign the displayed number to the next new customer registered in the store | High |
| PSM-T38958 | TC-22 [Operator][Functional] check that operator should not see the mailbox number or its prefix in Your Address when Hide mailbox number is checked | High |
| PSM-T38961 | TC-25 [Operator][Functional] check that operator should see the Random display unchanged (a sample number with the configured Mailbox Length digits) when Random is selected | High |
| PSM-T38967 | TC-31 [Operator][API] check that the system should return the next available mailbox number for the operator's store in the settings response | High |

**PSM-12791** (4)

| Key | TC title | Priority |
|---|---|---|
| PSM-T38914 | TC-01 [Operator][UI] check that operator should not see the printer icon beside the customer name on the customer details page | High |
| PSM-T38915 | TC-02 [Operator][Functional] check that operator should not be able to open the Print Customer Label dialog from the customer details page | High |
| PSM-T38926 | TC-13 [Operator][Functional] check that operator should still see the "1. Label Mail Items" section on the Upload Mail page | High |
| PSM-T38927 | TC-14 [Operator][Functional] check that operator should still be able to start barcode label printing from "1. Label Mail Items" (printer connection check) | High |

## Defect Regression (17)

| Key | TC title | Priority |
|---|---|---|
| DR-PSM-12635 | [Mailbox][Functional] check that the system should not charge storage from the original assignment date for items assigned while the account was Closed after it is reopened (PSM-12635) | High |
| DR-PSM-12761 | [Operator][Functional] check that operator should see the mailbox number (not "null"/blank) for recipients of deactivated or unsubscribed subscriptions in the assign toast and Upload By Customer (PSM-12761) | High |
| DR-PSM-12762 | [Operator][Functional] check that the system should AI-suggest the recipient of a deactivated or unsubscribed subscription on an Active account after Bulk Upload (PSM-12762) | High |
| DR-PSM-12810 | [Mailbox][API] check that the system should reject a Pickup request for a covered mail item (PSM-12810) | High |
| DR-PSM-12813 | [Mailbox][UI] check that user should see the subscription restriction (not "no active mailboxes") on Transfer of a covered mail item (PSM-12813) | Medium |
| DR-PSM-12814 | [Mailbox][API] check that the system should reject Discard (recycle) of a covered mail item (PSM-12814) | High |
| DR-PSM-12815 | [Mailbox][API] check that the system should reject Open & Scan on a covered mail item with the subscription error 422 code 9499 (PSM-12815) | Medium |
| DR-PSM-12816 | [Mailbox][API] check that the system should reject Return to Sender on a covered mail item with 422 code 9499 (PSM-12816) | Medium |
| DR-PSM-12817 | [Mailbox][API] check that the system should reject Consolidate on covered mail items with 422 code 9499 (PSM-12817) | Medium |
| DR-PSM-12818 | [Mailbox][API] check that the system should reject Shred on a covered mail item with 422 code 9499 (PSM-12818) | Medium |
| DR-PSM-12819 | [Mailbox][API] check that the system should reject Forward (ship) on a covered mail item with 422, not 500 (PSM-12819) | High |
| DR-PSM-12834 | [Mailbox][API] check that the system should reject Rescan on a covered mail item with 422 code 9499 (PSM-12834) | Medium |
| DR-PSM-12808 | [Mailbox][Functional] check that user should star a covered mail item (by design after the 2026-11-26 rule update, PSM-12808) | Medium |
| DR-PSM-12809 | [Mailbox][API] check that the system should accept Move to folder for a covered mail item (by design after the 2026-11-26 rule update, PSM-12809) | Medium |
| DR-PSM-12603 | [Operator][Functional] check that the system should not dispatch a push notification or send a New Mail email when mail is assigned to a Closed account (PSM-12603) | High |
| DR-PSM-12630 | [Operator][UI] check that the 0 in "New Items After Closing" should use the system grey like Figma (PSM-12630) | Low |
| DR-D37 | [Operator][Mobile view] check that the Assign Mail recipient dropdown should show the Closed label and the full mailbox number at 390 px (D37) | Medium |

## Targeted Regression — High (147)

**PSM-12534** (47)

| Key | TC title | Priority |
|---|---|---|
| PSM-T38274 | TC-03 [Operator][Functional] check that the system should cancel the customer's pending Scan request when the operator closes the account | High |
| PSM-T38275 | TC-04 [Operator][Functional] check that the system should cancel the customer's pending Shred request when the operator closes the account | High |
| PSM-T38276 | TC-05 [Operator][Functional] check that the customer's pending Discard request should stay "Recycle Pending" when the operator closes the account | High |
| PSM-T38277 | TC-06 [Operator][Functional] check that operator should not be able to close an account with a pending automated shipment and the account and items should stay unchanged | High |
| PSM-T38278 | TC-07 [Operator][Functional] check that operator should not be able to close an account with an in-progress operation and the account and items should stay unchanged | High |
| PSM-T38280 | TC-09 [Operator][Functional] check that an account whose closure was rejected should not appear in Reports → Closed Accounts | High |
| PSM-T38281 | TC-10 [Operator][Functional] check that Total mail items should count every item still at the store after closure with only Discard requests left pending and exclude recycled, shipped and picked-up items | High |
| PSM-T38282 | TC-11 [Operator][Functional] check that "New Items After Closing" should show 0 right after closure and count only items assigned later | High |
| PSM-T38284 | TC-13 [Operator][Functional] check that the system should create no Discard request and change no item status while the close request is pending | High |
| PSM-T38286 | TC-15 [Manager][Functional] check that items should be preserved after the Manager confirms the close request with no system Recycle, pending Scan and Shred canceled and the customer Discard still pending | High |
| PSM-T38287 | TC-16 [Operator][Functional] check that operator should not be able to send a second close request while one is pending | High |
| PSM-T38288 | TC-17 [Manager][Functional] check that a rejected close request should leave the account, its subscription and its items unchanged | High |
| PSM-T38289 | TC-18 [Operator][Functional] check that the account should appear in Reports → Closed Accounts only after the Manager confirms the close request | High |
| PSM-T38290 | TC-19 [Operator][Functional] check that operator should close only their own store's subscription of a multi-store account while the account stays Active at the other store | High |
| PSM-T38291 | TC-20 [Operator][Functional] check that closing at store A should not change the statuses of the account's items at store B | High |
| PSM-T38292 | TC-21 [Operator][Functional] check that each store's Closed Accounts report should show only its own items and count for a multi-store account | High |
| PSM-T38294 | TC-23 [Operator][Functional] check that discarding one closed account should not affect other closed accounts' items | High |
| PSM-T38295 | TC-24 [Operator][Functional] check that discarding a multi-store closed account should not affect its items at the other store | High |
| PSM-T38296 | TC-25 [Operator][Functional] check that "Discard Selected" should discard the eligible items of every selected closed account | High |
| PSM-T38297 | TC-26 [Operator][Functional] check that cancelling the Discard confirmation should create no Recycle request | High |
| PSM-T38298 | TC-27 [Operator][Functional] check that the activity/action log should record the operator closure with no Recycle entries | High |
| PSM-T38300 | TC-29 [Operator][Functional] check that operator should see "already closed" when closing an account that is already Closed | High |
| PSM-T38301 | TC-30 [Operator][Functional] check that double-clicking Close should create only one closure | High |
| PSM-T38302 | TC-31 [Manager][Functional] check that reopening an operator-closed account should return the items with only their Discard requests still pending and remove the account from Closed Accounts | High |
| PSM-T38312 | TC-41 [Operator][Authentication] check that an operator whose session expired should be sent to login when clicking Close and the account should stay Active | High |
| PSM-T38313 | TC-42 [Operator][Authentication] check that a logged-out user opening Reports → Closed Accounts by URL should be redirected to login | High |
| PSM-T38314 | TC-43 [Operator][Authorization] check that an operator of another store should not find or close the account in the Customers list | High |
| PSM-T38315 | TC-44 [Operator][Authorization] check that an operator of another store should not see the closed account in their Closed Accounts report | High |
| PSM-T38318 | TC-46 [Operator][API] check that the system should return success for a close request and create a close-request record without changing items | High |
| PSM-T38319 | TC-47 [Operator][API] check that the system should return 403 code 188 when closing with a pending automated shipment | High |
| PSM-T38320 | TC-48 [Operator][API] check that the system should reject a duplicate close request with error code 9438 | High |
| PSM-T38321 | TC-49 [Operator][API] check that the system should reject closing an already-Closed account | High |
| PSM-T38322 | TC-50 [Operator][API] check that the system should return 401 for the close endpoint without a token | High |
| PSM-T38323 | TC-51 [Operator][API] check that the system should reject another store's operator token on the close endpoint and close nothing | High |
| PSM-T38324 | TC-52 [Mailbox][API] check that the system should reject a customer token on the operator close and recycle endpoints | High |
| PSM-T38325 | TC-53 [Operator][API] check that the system should reject a subscription ID that belongs to another account and close nothing | High |
| PSM-T38326 | TC-54 [Operator][API] check that the system should return 422 when account_store_subscription_ids is missing | High |
| PSM-T38327 | TC-55 [Operator][API] check that recycle-account-items should create Recycle requests only for the operator's store items of the selected account | High |
| PSM-T38328 | TC-56 [Operator][API] check that the Closed Accounts list API should return items_count equal to all of the account's items at the store | High |
| PSM-T38329 | TC-57 [Operator][API] check that the system should cancel pending customer requests except Discard and create no Recycle request after the Manager confirms a close request | High |
| PSM-T38330 | TC-58 [Operator][Functional] check that the system should cancel every pending request except Discard when the operator closes an account that has all request types pending | High |
| PSM-T38331 | TC-59 [Manager][Functional] check that the system should cancel every pending request except Discard when the Manager confirms the close request of an account that has all request types pending | High |
| PSM-T38332 | TC-60 [Operator][API] check that only Discard operations should stay pending for the closed account after closure and no Recycle request should be created | High |
| PSM-T38333 | TC-61 [Operator][Functional] check that operator should close an account with a pending shipment at a manual-shipment store and the pending shipment should be canceled | High |
| PSM-T38334 | TC-62 [Operator][API] check that the system should return 200 for a close with a pending manual shipment and the shipment request should be canceled | High |
| PSM-T38335 | TC-63 [Operator][Functional] check that an operator with the Operator role should close an account with the same preservation result as an Admin operator | High |
| PSM-T38336 | TC-64 [Operator][Functional] check that an operator with the Operator role should discard preserved items from Closed Accounts only for their own store | High |

**PSM-12552** (10)

| Key | TC title | Priority |
|---|---|---|
| PSM-T38379 | TC-03 [Mailbox][Functional] check that the system should not send an "AI summary ready" email when an AI summary is ready | High |
| PSM-T38380 | TC-04 [Mailbox][Functional] check that user should see the generated AI summary on the item details screen after requesting it | High |
| PSM-T38381 | TC-05 [Mailbox][Functional] check that the system should not send any ready notification when user re-summarizes an item | High |
| PSM-T38382 | TC-06 [Mailbox][Functional] check that the system should not send any ready notification for summaries generated by the "Generate AI summaries after scanning" automation rule | High |
| PSM-T38386 | TC-10 [Mailbox][Functional] check that the system should still send push notifications for other completed requests (ship, discard, shred) | High |
| PSM-T38387 | TC-11 [Mailbox][Functional] check that the system should not send any notification when AI summary generation fails or is refused | High |
| PSM-T38392 | TC-16 [Mailbox][Functional] check that the system should still fire the Zapier "AI Summary Completed" trigger with the same payload | High |
| PSM-T38402 | TC-26 [Mailbox][API] check that the system should send no ready notification for summaries produced by the "Auto AI summary" rule enabled through the Account API | High |
| PSM-T38403 | TC-27 [Mailbox][API] check that the system should reject an AI summary request for another account's item and send no notification | High |
| PSM-T38404 | TC-28 [Mailbox][API] check that the system should return 401 for an AI summary request with no token or an expired token | High |

**PSM-12707** (27)

| Key | TC title | Priority |
|---|---|---|
| PSM-T38815 | TC-02 [Operator][Functional] check that operator should see a Closed Accounts row for an Unsubscribed store subscription on an Active account | High |
| PSM-T38816 | TC-03 [Operator][Functional] check that operator should see a Closed Accounts row for a store subscription closed by the operator on a Suspended account | High |
| PSM-T38822 | TC-09 [Operator][Functional] check that operator should see only the logged-in store's items and counts for a multi-store account | High |
| PSM-T38825 | TC-12 [Operator][Functional] check that the system should keep the first deactivation date as Closing Date when the account is closed later | High |
| PSM-T38827 | TC-14 [Operator][Functional] check that the system should increase the count when an item is assigned through Upload By Customer, Assign Pending, Assign Flagged and Returned Mail | High |
| PSM-T38828 | TC-15 [Operator][Functional] check that the system should not list a customer-unsubscribed subscription whose remaining items all have pending Discard requests and should not count those items | High |
| PSM-T38841 | TC-28 [Operator][Functional] check that operator should discard the items of a closed subscription on a Suspended account | High |
| PSM-T38844 | TC-31 [Operator][Functional] check that the system should not touch items of the account's active subscriptions when a deactivated subscription is discarded | High |
| PSM-T38845 | TC-32 [Operator][Functional] check that the system should not create a second Discard request for items that already have one | High |
| PSM-T38847 | TC-34 [Operator][Functional] check that the system should not reactivate the subscription or change the account status after Discard Completed | High |
| PSM-T38848 | TC-35 [Operator][Functional] check that the system should not charge a fee or use plan allowance for a Discard on an Active account | High |
| PSM-T38852 | TC-39 [Operator][Functional] check that the system should keep a pending customer Discard request when the subscription is reactivated | High |
| PSM-T38854 | TC-41 [Operator][Functional] check that the system should not restore a Discard Completed item when the subscription is reactivated | High |
| PSM-T38855 | TC-42 [Operator][Functional] check that the system should reset the count and create automatic Discard requests when the customer deactivates again | High |
| PSM-T38856 | TC-43 [Operator][Functional] check that the system should reset the count without automatic Discard requests when the operator closes the subscription again | High |
| PSM-T38858 | TC-45 [Operator][Functional] check that the system should not cancel pending Discard requests when the subscription is closed again | High |
| PSM-T38860 | TC-47 [Operator][Functional] check that the system should reject a second operator's Discard on an already discarded row with "Recycle not allowed for account" | High |
| PSM-T38864 | TC-51 [Operator][Authorization] check that an operator with the Operator role should discard from the Closed Accounts report | High |
| PSM-T38870 | TC-57 [Operator][API] check that the system should create Recycle requests only for the deactivated subscription's items of an Active account | High |
| PSM-T38871 | TC-58 [Operator][API] check that the system should reject Discard for an account with only active subscriptions at the store | High |
| PSM-T38872 | TC-59 [Operator][API] check that the system should reject Discard for another store's account | High |
| PSM-T38873 | TC-60 [Operator][API] check that the system should return 401 without a token and reject a customer token | High |
| PSM-T38874 | TC-61 [Operator][API] check that the system should not create duplicate Recycle requests when Discard is sent twice | High |
| PSM-T38884 | TC-71 [Operator][Functional] check that operator should see preserved items in Mail Items with New Items After Closing 0 after the operator closes an account | High |
| PSM-T38885 | TC-72 [Operator][Functional] check that operator should see preserved items in Mail Items with New Items After Closing 0 after the operator closes a store subscription of an Active account | High |
| PSM-T38887 | TC-74 [Operator][Functional] check that the system should not list an active account with a pending close request until the closure succeeds | High |
| PSM-T38888 | TC-75 [Operator][Functional] check that operator should discard preserved items directly to Discard Completed without submitting Discard requests | High |

**PSM-12725** (18)

| Key | TC title | Priority |
|---|---|---|
| PSM-T38728 | TC-02 [Mailbox][Functional] check that the system should not accrue storage on items of the Closed store subscription while items on the account's Suspended subscription keep accruing | High |
| PSM-T38729 | TC-03 [Mailbox][Functional] check that the system should not accrue storage on items assigned while the store subscription is Unsubscribed | High |
| PSM-T38732 | TC-06 [Mailbox][Functional] check that the system should charge the plan's daily storage fee only after the free storage days end | High |
| PSM-T38733 | TC-07 [Mailbox][Functional] check that the system should charge storage using the plan current when the storage job runs after a plan change post-reactivation | High |
| PSM-T38735 | TC-09 [Mailbox][Functional] check that the system should start storage from the reopen date for items assigned while the account was Closed after a Manager reopens the account | High |
| PSM-T38736 | TC-10 [Mailbox][Functional] check that the system should keep accruing storage during a second closure after reactivation, with no free-day reset on the second reactivation | High |
| PSM-T38737 | TC-11 [Mailbox][Functional] check that the system should submit Discard requests automatically for items present when the Customer deactivates the subscription again after reactivation | High |
| PSM-T38738 | TC-12 [Operator][Functional] check that the system should keep item statuses without automatic Discard requests when an Operator closes the account after reactivation | High |
| PSM-T38739 | TC-13 [Manager][Functional] check that the system should keep item statuses without automatic Discard requests when a Manager deactivates the subscription after reactivation | High |
| PSM-T38740 | TC-14 [Mailbox][Functional] check that the system should keep pending Discard requests after the Customer resubscribes to the same address | High |
| PSM-T38741 | TC-15 [Mailbox][Functional] check that the system should not accrue storage on items with a pending Discard request after reactivation | High |
| PSM-T38742 | TC-16 [Mailbox][Functional] check that the system should resume storage counting without a free-day reset after the Customer cancels a pending Discard post-resubscribe | High |
| PSM-T38744 | TC-18 [Mailbox][Functional] check that the system should keep storage unchanged on the account's other active store subscription while one subscription is deactivated and reactivated | High |
| PSM-T38747 | TC-21 [Mailbox][Functional] check that the system should apply the avoid-storage rule to items assigned while closed before fees start, counting from the reactivation date | High |
| PSM-T38751 | TC-25 [Mailbox][Functional] check that the system should collect the storage fees of these items with the next scheduled renewal | High |
| PSM-T38761 | TC-33 [Mailbox][API] check that the system should cancel a pending Discard through the API after resubscribing and return 200 with the item status restored | High |
| PSM-T38774 | TC-46 [Mailbox][Functional] check that the system should keep counting storage from the assignment date for items assigned before the account was closed after a Manager reopens it | High |
| PSM-T38775 | TC-47 [Mailbox][Functional] check that the system should charge storage after the free days counted from reactivation when the avoid-storage rule is off | High |

**PSM-12734** (29)

| Key | TC title | Priority |
|---|---|---|
| PSM-T38413 | TC-06 [Mailbox][UI] check that user should see the Please Confirm dialog with the restricted count and the subscription reason for a mixed selection | High |
| PSM-T38414 | TC-07 [Mailbox][UI] check that user should see the Action Not Allowed bulk dialog with the restricted count when all selected items are restricted | High |
| PSM-T38415 | TC-08 [Mailbox][Functional] check that user should open the details of a covered mail item without any error | High |
| PSM-T38416 | TC-09 [Mailbox][Functional] check that user should get the same rule on items assigned before and after the deactivation with Move, Star, Download and Email as PDF allowed and other operations restricted | High |
| PSM-T38417 | TC-10 [Mailbox][Functional] check that user should find the items of an Unsubscribed address restricted | High |
| PSM-T38418 | TC-11 [Mailbox][Functional] check that user should find the items of a store subscription closed by the Operator restricted | High |
| PSM-T38419 | TC-12 [Mailbox][Functional] check that user should find covered items restricted while the account is Active | High |
| PSM-T38424 | TC-17 [Mailbox][Functional] check that user should not request Forward on a covered mail item | High |
| PSM-T38426 | TC-19 [Mailbox][Functional] check that user should not request Discard on a covered mail item | High |
| PSM-T38427 | TC-20 [Mailbox][Functional] check that user should not request Shred on a covered mail item | High |
| PSM-T38438 | TC-31 [Mailbox][Functional] check that user should process only the eligible items after confirming a mixed selection | High |
| PSM-T38440 | TC-33 [Mailbox][Functional] check that the system should process no item when all selected items are restricted | High |
| PSM-T38441 | TC-34 [Mailbox][Functional] check that user should see existing exclusion reasons next to the subscription reason | High |
| PSM-T38445 | TC-38 [Mailbox][Functional] check that the system should not auto-scan a covered item while scanning items of the account's active store | High |
| PSM-T38446 | TC-39 [Mailbox][Functional] check that the system should not apply a user automation rule to a covered item | High |
| PSM-T38447 | TC-40 [Mailbox][Functional] check that the system should not apply auto-discard, auto-shred or avoid-storage rules to a covered item | High |
| PSM-T38449 | TC-42 [Mailbox][Functional] check that the system should skip covered items in automations whether the account is Active, Suspended or Closed | High |
| PSM-T38453 | TC-46 [Mailbox][Functional] check that user should regain operations after re-adding an address the Operator closed | High |
| PSM-T38460 | TC-52 [Mailbox][Functional] check that the system should not show 1583 banners or change the 1583 tab when an item is assigned to a closed US address | High |
| PSM-T38465 | TC-57 [Mailbox][Functional] check that the system should not create Discard requests for covered items when the account is closed | High |
| PSM-T38466 | TC-58 [Mailbox][Functional] check that the system should keep the earlier automatic Discard requests of items assigned before the deactivation when the account is closed | High |
| PSM-T38468 | TC-60 [Mailbox][Authorization] check that a Manager through Remote Login should view covered items but get Action Not Allowed on any operation | High |
| PSM-T38469 | TC-61 [Mailbox][Authorization] check that an Operator through Remote Login should view covered items but get Action Not Allowed on any operation | High |
| PSM-T38474 | TC-66 [Mailbox][API] check that the system should reject an Open & Scan request on a covered item with 422 | High |
| PSM-T38477 | TC-69 [Mailbox][API] check that the system should process only eligible IDs in a bulk request with covered and eligible items | High |
| PSM-T38478 | TC-70 [Mailbox][API] check that the system should reject an Account API-key request on a covered item with 422 | High |
| PSM-T38483 | TC-75 [Mailbox][Functional] check that user should download and email as PDF an item assigned before the deactivation as today | High |
| PSM-T38485 | TC-77 [Mailbox][Functional] check that user should see items assigned before and after the deactivation all counted as restricted in a mixed selection | High |
| PSM-T38486 | TC-78 [Mailbox][API] check that the system should accept move, favorite and email as PDF and reject other operations on items assigned before and after the deactivation | High |

**PSM-12561** (2)

| Key | TC title | Priority |
|---|---|---|
| PSM-T38893 | TC-02 [Mailbox][Functional] check that user should not see the store contact email in the Email field when it differs from the brand support email | High |
| PSM-T38894 | TC-03 [Mailbox][Functional] check that user should see each store's own brand support email for addresses at stores of different brands | High |

**PSM-12773** (13)

| Key | TC title | Priority |
|---|---|---|
| PSM-T38938 | TC-03 [Operator][Functional] check that operator should see the first number of the range when no number in the range is assigned | High |
| PSM-T38939 | TC-04 [Operator][Functional] check that operator should see the lowest From value when several ranges exist and none of their numbers is assigned | High |
| PSM-T38940 | TC-05 [Operator][Functional] check that operator should see the first free number of the next range in ascending order when the lower range is full | High |
| PSM-T38941 | TC-06 [Operator][Functional] check that operator should see a released, unassigned mailbox number when every number in the range is assigned and all numbers up to it are held | High |
| PSM-T38942 | TC-07 [Operator][Functional] check that operator should see the first free number after a full range instead of the highest assigned number + 1 | High |
| PSM-T38943 | TC-08 [Operator][Functional] check that operator should see the lowest free in-range number, not a released number, when both exist | High |
| PSM-T38949 | TC-14 [Operator][Functional] check that operator should see the following number after the displayed number is assigned and the page is reloaded | High |
| PSM-T38950 | TC-15 [Operator][Functional] check that the system should keep existing customers' mailbox numbers unchanged after the range is changed and saved | High |
| PSM-T38952 | TC-17 [Operator][Functional] check that operator should see the revalidated next available number after changing the range and clicking Save, without reloading the page | High |
| PSM-T38954 | TC-19 [Operator][Functional] check that operator should see the next available number after switching from Random to Sequential and saving | High |
| PSM-T38965 | TC-29 [Operator][Authentication] check that the system should redirect to the login page when Mailbox Settings is opened without a session | High |
| PSM-T38970 | TC-34 [Operator][API] check that the system should return 401 when the store settings API is called without a token | High |
| PSM-T38971 | TC-35 [Operator][API] check that the system should return 403 when an operator requests another store's settings | High |

**PSM-12791** (1)

| Key | TC title | Priority |
|---|---|---|
| PSM-T38917 | TC-04 [Operator][Functional] check that operator should not see the printer icon for Active, Invited and Closed customers | High |
