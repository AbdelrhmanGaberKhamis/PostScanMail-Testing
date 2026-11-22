# PSM-12725 – Test case titles (draft for approval)

Environment: beta · Module: Mailbox (Operator/Manager where the action happens there) · Default priority: High
Types: Functional, UI, Authorization, API, DB (read-only), Responsiveness, Mobile view, Performance. No Figma frames exist for this story, so there are no Figma cases.
Requirements: AC-01 to AC-10 (story), AC-G01 to AC-G11 (PO answers, 2026-11-18), REQ-01 (international & domestic stores).

## Functional (25)

| ID | Title | Covers | Priority |
|---|---|---|---|
| TC-01 | [Mailbox][Functional] check that user should not accrue storage days or fees on items assigned while the store subscription is Deactivated | AC-01, AC-G04 | High |
| TC-02 | [Mailbox][Functional] check that user should not accrue storage on items assigned while the store subscription is Closed and the account is Suspended | AC-01 | High |
| TC-03 | [Mailbox][Functional] check that user should not accrue storage on items assigned while the store subscription is Unsubscribed | AC-G04 | High |
| TC-04 | [Mailbox][Functional] check that user should have storage counting start on the reactivation date (UTC day 1) for items assigned while the subscription was deactivated | AC-02, AC-G01 | High |
| TC-05 | [Mailbox][Functional] check that user should get the plan's free storage days in full after reactivation before any storage fee is charged | AC-04 | High |
| TC-06 | [Mailbox][Functional] check that user should be charged the plan's daily storage fee only after the free storage days end | AC-05, AC-04 | High |
| TC-07 | [Mailbox][Functional] check that user should be charged storage using the plan current when the storage job runs after changing plan post-reactivation | AC-03, AC-G03 | High |
| TC-08 | [Mailbox][Functional] check that user should be charged storage from the reactivation day when the current plan has 0 free storage days | AC-04, AC-G03 | Medium |
| TC-09 | [Mailbox][Functional] check that user should have storage start from the reopen date for items assigned while the account was Closed after a Manager reopens the account | AC-G02 | High |
| TC-10 | [Mailbox][Functional] check that user should have storage continue from the days already counted after a second closure and reactivation, without counting the closed period | AC-G05 | High |
| TC-11 | [Mailbox][Functional] check that user should have Discard requests submitted automatically for items present when the Customer deactivates the subscription again after reactivation | AC-06 | High |
| TC-12 | [Operator][Functional] check that user should keep item statuses without automatic Discard requests when an Operator closes the account after reactivation | AC-07 | High |
| TC-13 | [Manager][Functional] check that user should keep item statuses without automatic Discard requests when a Manager deactivates the subscription after reactivation | AC-07 | High |
| TC-14 | [Mailbox][Functional] check that user should keep pending Discard requests after resubscribing to the same address | AC-08 | High |
| TC-15 | [Mailbox][Functional] check that user should not accrue storage on items with a pending Discard request after reactivation | AC-G06 | High |
| TC-16 | [Mailbox][Functional] check that user should resume storage counting without a free-day reset after cancelling a pending Discard post-resubscribe | AC-09, AC-G06 | High |
| TC-17 | [Mailbox][Functional] check that user should be able to cancel the pending Discard of any item of the resubscribed store subscription, including Operator Closed Account Discards | AC-G06 | Medium |
| TC-18 | [Mailbox][Functional] check that user should keep storage unchanged on the account's other active store subscription while one subscription is deactivated and reactivated | AC-10 | High |
| TC-19 | [Mailbox][Functional] check that user should accrue storage from the reactivation date when the subscription is reactivated while the account is Suspended | AC-G08 | Medium |
| TC-20 | [Mailbox][Functional] check that user should keep the current storage calculation for items assigned before the subscription was deactivated | AC-G10 | High |
| TC-21 | [Mailbox][Functional] check that user should have the avoid-storage rule discard items assigned while closed before fees start, counting from the reactivation date | AC-G07 | High |
| TC-22 | [Mailbox][Functional] check that user should have storage for items at an international store follow the same rule using that store's own storage settings | AC-G09, REQ-01 | Medium |
| TC-23 | [Mailbox][Functional] check that user should keep the existing storage behavior for items of a Transferred store subscription | AC-G04 | Medium |
| TC-24 | [Mailbox][Functional] check that user should not be charged storage for items picked up or shredded before the free storage days end after reactivation | AC-04 | Medium |
| TC-25 | [Mailbox][Functional] check that user should have the storage fees of these items collected with the next scheduled renewal | AC-05 | High |

## UI (3)

| ID | Title | Covers | Priority |
|---|---|---|---|
| TC-26 | [Mailbox][UI] check that user should see storage charges for these items on Current Monthly Usage with days counted from reactivation | AC-G11, AC-02 | Medium |
| TC-27 | [Mailbox][UI] check that user should see storage charges for these items on the billing statement after renewal | AC-G11 | Medium |
| TC-28 | [Mailbox][UI] check that user should see no storage charge for these items on Current Monthly Usage while the subscription is deactivated | AC-01, AC-G11 | Medium |

## Authorization (3)

| ID | Title | Covers | Priority |
|---|---|---|---|
| TC-29 | [Mailbox][Authorization] check that user should see storage charges on Current Monthly Usage and statements only as the account owner or an admin sub-user | AC-G11 | Medium |
| TC-30 | [Mailbox][Authorization] check that user should not access billing statements or Current Monthly Usage as a regular sub-user | AC-G11 | Medium |
| TC-31 | [Mailbox][Authorization] check that user should only cancel pending Discards on items their role can access after resubscribing | AC-G06 | Medium |

## API (5)

| ID | Title | Covers | Priority |
|---|---|---|---|
| TC-32 | [Mailbox][API] check that user should get storage lines counted from the reactivation date from the current monthly usage endpoint | AC-02, AC-G11 | High |
| TC-33 | [Mailbox][API] check that user should cancel a pending Discard through the API after resubscribing and get 200 with the item status restored | AC-09, AC-G06 | High |
| TC-34 | [Mailbox][API] check that user should be rejected when cancelling a pending Discard through the API while the subscription is still deactivated | AC-09 | Medium |
| TC-35 | [Mailbox][API] check that user should get 403/404 when reading another account's usage or cancelling its Discard with their own token | AC-10 | Medium |
| TC-36 | [Mailbox][API] check that user should get 401 from the usage and cancel-Discard endpoints without a valid token | AC-G11 | Low |

## DB – beta, read-only (5)

| ID | Title | Covers | Priority |
|---|---|---|---|
| TC-37 | [Mailbox][DB] check that user should have item_mail.storage_started_at set to the reactivation date (UTC) for items assigned while deactivated | AC-02, AC-G01 | High |
| TC-38 | [Mailbox][DB] check that user should have no account_item_mail_storage rows created for these items by a storage run while the subscription is deactivated | AC-01 | High |
| TC-39 | [Mailbox][DB] check that user should have days_in_storage exclude the deactivated period after reactivation | AC-02, AC-G05 | High |
| TC-40 | [Mailbox][DB] check that user should have no new storage days recorded for items with a pending Discard request | AC-G06 | Medium |
| TC-41 | [Mailbox][DB] check that user should have unchanged storage rows on the account's other store subscription | AC-10 | Medium |

## Responsiveness / Mobile view (2)

| ID | Title | Covers | Priority |
|---|---|---|---|
| TC-42 | [Mailbox][Responsiveness] check that user should read the storage lines on Current Monthly Usage and statements at tablet width (768px) without overlap | AC-G11 | Low |
| TC-43 | [Mailbox][Mobile view] check that user should read the storage lines on Current Monthly Usage and statements in mobile view (390px) | AC-G11 | Low |

## Performance (2) – targets assumed, adjust if you have real ones

| ID | Title | Covers | Priority |
|---|---|---|---|
| TC-44 | [Mailbox][Performance] check that user should have the Renew Storage command finish within 60 s for an account with 200 items across reactivated and active subscriptions | AC-05 | Low |
| TC-45 | [Mailbox][Performance] check that user should get the current monthly usage endpoint with p95 < 800 ms and < 1% errors at 50 concurrent users | AC-G11 | Low |

**Total: 45** (Functional 25, UI 3, Authorization 3, API 5, DB 5, Responsiveness 1, Mobile view 1, Performance 2)

## Coverage check

Every requirement has at least one test case: AC-01 (TC-01/02/28/38), AC-02 (TC-04/26/32/37/39), AC-03 (TC-07), AC-04 (TC-05/06/08/24), AC-05 (TC-06/25/44), AC-06 (TC-11), AC-07 (TC-12/13), AC-08 (TC-14), AC-09 (TC-16/33/34), AC-10 (TC-18/35/41), REQ-01 (TC-22), AC-G01 (TC-04/37), AC-G02 (TC-09), AC-G03 (TC-07/08), AC-G04 (TC-01/03/23), AC-G05 (TC-10/39), AC-G06 (TC-15/16/17/31/33/40), AC-G07 (TC-21), AC-G08 (TC-19), AC-G09 (TC-22), AC-G10 (TC-20), AC-G11 (TC-26 to TC-30, TC-32, TC-36, TC-42, TC-43, TC-45).
