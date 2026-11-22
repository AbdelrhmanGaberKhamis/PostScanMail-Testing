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

## Continued on the primary PC (2026-11-18, run execu_20261118_2125_primary)

Online report: https://claude.ai/artifact/6Ak3pxdi6XLe3ueZjR4qt5 · Bugs renumbered globally: D-01 → **D59**; new D60 (regular sub-user reads billing via API, = F-01) and D61 (Usage Details labels break mid-word).

| Time | Action | Result |
|---|---|---|
| 21:20 | DB: account 814109 | Sub 467247 Active again in place (same id, plan 7663, deactivated_at NULL). X0 + 6182338/39/40 still status 9. **325 extra items** (6184236..6184560) assigned 16:02–16:07 by stephanie@ — not from either QA session; tester chose to keep account A |
| 21:25 | Approved run 1: 814109 @ 2026-12-18T15:00, uuid 9d5eec70-e396-11f1-a400-db0299ef9c90 | Only the 325 extra items charged; no line/row for X0 or the pending-Discard items → TC-15, TC-40 Pass. Usage Details: 325 items in storage $276.25 |
| 21:28 | TC-33: cancel-recycle 6182340 (API, owner) | 200; status 9 → 60 → Pass |
| 21:31:17 | X0 Discard cancelled in Mailbox (Trash → Pending Discard/Shred → Cancel Request) | Toast "Discard has been canceled for 1 item." |
| 21:31 | Approved run 2: 814109 @ 2026-12-20T15:00, uuid 6bdfa1c0-e397-11f1-909d-3fd113494bc8 | X0 assigned_at, 19 days 12-02..12-20; 859144 assigned_at 11-12, 25 days 11-26..12-20 (no reset) → TC-20 Pass; TC-16 Blocked (D59) |
| 21:35:25 | C0 6184562 / 860307 assigned to 814105 (Active) | storage_started_at NULL |
| 21:35:55 | Manager (admin API) closes 814105 sub 467240 | account 0; older item 6182332 scan request cancelled (status 1 → 60), no Discard |
| 21:37:03 | C1 6184563 / 860308 assigned while Closed | OK (assignment to a Closed account works) |
| 21:37:25 | Manager reopen (AccountController@reopenAccount) | C1 storage_started_at 21:37:23 |
| 21:37 | Approved run 3: 814105 @ 2026-12-04T22:00, uuid 4c421850-e398-11f1-9f9a-1dc1b5ad6883 | C1 clock_source=storage_started_at; C0 + 859136 assigned_at → TC-09, TC-46 Pass |
| 21:38:33 | Operator admin anaheim-admin@ closes 814105 | statuses unchanged, no Discard → TC-12 Pass (stephanie@ = 403 code 15) |
| 21:39–21:42 | TC-42/43 (768/390), TC-29/30 on account 377 | TC-29 Pass; TC-30 UI Pass (API = D60); TC-42/43 Fail (D61) |

### Next steps
1. Tester decisions: file D59/D60/D61?; TC-37 expectations (storage_started_at NULL for pre-close items, last_renewal_date before the first run).
2. After the D59 fix: all cases in the report's "Not verifiable" table (account A deactivate → assign X1 → resubscribe → runs).
3. Account S for TC-02/TC-19; TC-44/45 after the merge to master.

## Pass 2 (2026-11-18 21:52–22:59 UTC, primary PC)

- **D59 withdrawn:** account B 814110 Store 6 deactivated by the customer 21:52:11 → Operator Upload By Customer → Upload & Assign to "QA12707 A2" succeeded 21:55:27 (item 6184564 / 860309).
- **Filed live bugs:** D60 = PSM-12768 (regular sub-user reads billing via API), D61 = PSM-12769 (Usage Details labels break mid-word). Both assigned + Caused By Amr Ibrahim mohamed.
- **Data:** B1 860309, B4 860310, B6 860311, B7 860312 assigned while Unsubscribed. B2 116504 at Albuquerque. R = 22:39:46. Account A: Manager deactivated Store 6 at 22:51:43, X1 860313.
- **Runs (approved):** S1 b1340fb0 @12-18, S2 6fe03100 @12-01, S3 7db6ba10 @12-02, S4 d498d790 @12-04, S5 26495c60 @12-06 (all 814110); renewal 5afbc770 @12-12; S6 ce7f5540 (814109 @12-18); S7 971ffcc0 (814110 @12-14).
- **Results (Zephyr PSM-R7):** 29 Pass, 2 Fail (PSM-12769), 8 Blocked (TC-02/19 account S, TC-10/39 simulated dates, TC-22 international, TC-24 pickup part, TC-31 no free mailbox slot, TC-17 X4), 8 not run (TC-08, TC-21, TC-23, TC-35, TC-36, TC-44, TC-45, TC-47).
- **Incident:** my Operator local-pick-up call picked up all 5 Store 6 items of B at 22:42:43. Reverted with revert-pickup at 22:45:42.
- **Current state:** account B Store 6 Active (plan 7663); account A Store 6 deactivated (status 6, Manager).
