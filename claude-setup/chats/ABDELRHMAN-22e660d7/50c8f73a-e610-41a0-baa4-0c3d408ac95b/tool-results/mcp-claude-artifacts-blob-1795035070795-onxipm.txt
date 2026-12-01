# PSM-12725 – Execution log (beta)

Cycle: Zephyr **PSM-R7** (47 test cases, all Not Executed so far). Times are UTC.

## Test data

| Role | Account | Login | Store 6 subscription | Other subscription | Notes |
|---|---|---|---|---|---|
| A | **814109** (replaced 814111 – a customer can't deactivate their only store, code 9433) | qa.psm12707.a3@softxpertdev.com | 467247, mailbox 30673, plan 9716 | 920 (467248) Active | recipient "QA12707 A3" (alias 837590), user 806730 |
| B | 814110 | qa.psm12707.a2@softxpertdev.com | 467249, mailbox 81475 | 920 (467250) | recipient "QA12707 A2" |
| C | 814105 | qa.psm12534.a7@softxpertdev.com | 467240, mailbox 35778 | – | recipient "QA A7PSM12534" |
| I | 809453 | qa.psm12097.reg1@softxpertdev.com | – | 1533 (462809, international), mailbox 16 | |

## Timeline

| Time | Action | Result |
|---|---|---|
| 14:15:21 | Operator Upload By Customer → 814111 (mailbox 13808) | Item 6184226 / barcode 859971 assigned (single-store account; kept as reference only) |
| 14:19:06 | Customer 814111 deactivates its only store (Store 6) via API | **401 code 9433 "Account is only subscribed to this store."** – existing rule; account A replaced by 814109 |
| 14:21:39 | Operator Upload By Customer → 814109 Store 6 (Active) = **X0** | Item **6184228**, barcode **859973**, item_mail 6163651, assigned 14:21:39 |
| 14:21:46 | Customer 814109 deactivates Store 6 (467247) via `POST …/account-store-subscriptions/467247/actions/deactivate` | 200. Subscription → **Unsubscribed (6)**, deactivated_at 14:21:46, actor 3 (customer). Store 920 stays Active |
| 14:21:46 | (automatic) | X0 and the 3 older Store 6 items → last_status_id **9** (Discard submitted by the current Customer deactivation process – AC-06 behavior); their last_renewal_date set to 14:21:46 |
| 14:24:59 | Operator Upload By Customer → 814109 Store 6 (Unsubscribed) = **X1** | Toasts: "1 item was uploaded successfully." + **"Unauthorized access" / "You are not authorized to perform this action. Please contact your administrator."** Item **6184229**, barcode **859974** created but **NOT assigned** (assigned_user_alias_id NULL, assigned_at NULL, status 59, no user link); Assign Mail pending 36 → 37 |

| 14:49:10 | **TC-34** – customer cancels X0's pending Discard via `POST /items/actions/cancel-recycle {"ids":[6184228]}` while Store 6 is Unsubscribed | **PASS** – refused: HTTP 401, code 9431 "Account store subscription is not active"; X0 stays status 9 |
| 14:57:43 | Customer 814109 **resubscribes** to Store 6 (Mailbox → Settings → Mailing Addresses → Add Address → ZIP 92801 → "Anaheim, 1950 W Corporate Way" → Standard $20 monthly → Add). Request: `POST /accounts/814109/actions/subscribe {"store_id":6,"plan_id":7663,"address_id":1004}` | 200 `{"status":1,"data":true}`. **R (reactivation) = 2026-11-18 14:57:43 UTC.** Not yet verified in the DB (next step) |

## Next steps (where execution stopped)

1. Verify account 814109 Store 6 status after the resubscribe (`SELECT id, instore_id, subscription_status, plan_id, deactivated_at FROM account_instore_subscription WHERE account_id=814109`): a new or reactivated subscription, Active, plan 7663 (Standard).
2. **TC-14:** X0 (6184228) and the 3 older items must still be `last_status_id` 9 (Discard pending) after the resubscribe.
3. **TC-15 / TC-40:** approved storage run `node tools/devdash_renew_storage.js 814109 2026-12-18T15:00 --items 6163651` → no storage cost for X0 while its Discard is pending; DB `account_item_mail_storage` has no new days for item_mail 6163651.
4. **TC-33:** cancel the Discard of one older item (e.g. 6182340) via `POST /items/actions/cancel-recycle` with A's token → expect 200 and status back from 9.
5. **TC-16 / TC-20 / TC-17:** cancel X0's Discard in the Mailbox UI, run storage again (`… 814109 2026-12-20T15:00 --items 6163651`) → X0 counts from its own assigned_at (14:21:39, clock_source=assigned_at), no free-day reset.
6. Account C path (TC-09, TC-46, TC-37, TC-12): assign C0 to 814105 (mailbox 35778, "QA A7PSM12534") while Active → Manager closes account C → assign C1 while closed → Manager reopens → DB storage_started_at(C1) = reopen time; storage run `… 814105 <reopen+N+2d>` → C1 from reopen, C0 from assigned_at → Operator closes account C → items keep statuses.
7. UI/auth: TC-29, TC-30 (Billing visibility owner/admin/sub-user, account 377), TC-42/43 (Usage Details at 768px / 390px).
8. **Waiting for the D-01 fix:** TC-01, 03–08, 10, 11 (repeat-deactivation part), 13, 18, 21, 22, 24–28, 31, 32, 38–41, 47. **Last:** TC-02/TC-19 (account S – give the tester an account with a closed subscription to suspend in the DB), TC-44/45 (performance, after merge to master, with approval).

## Findings so far (not filed)

| ID | Finding | Evidence | Story |
|---|---|---|---|
| D-01 (candidate) | Operator **Upload By Customer → Upload & Assign** to a recipient whose Store 6 subscription is **Unsubscribed** (customer deactivation) uploads the item but refuses the assignment with "Unauthorized access"; the item stays unassigned (pending). | item 6184229 / barcode 859974; screenshot `op_assign_PSM_12725_A_X1_while_unsubscribed_.png` | PSM-12698 (assign to recipients of deactivated subscriptions) – blocks the "assigned while closed" data for PSM-12725 |
| F-01–F-04 | API role matrix findings | `04 - API/PSM-12725_API_Role_Matrix_Results.md` | |
| Note | Customer deactivation of the only store subscription returns HTTP **401** (code 9433) for a business-rule refusal; 400/422 would fit better. | 14:19:06 | – |

## Storage runs (approved list: 814109, 814110, 814105, 809453)

None yet for PSM-12725 test data.
