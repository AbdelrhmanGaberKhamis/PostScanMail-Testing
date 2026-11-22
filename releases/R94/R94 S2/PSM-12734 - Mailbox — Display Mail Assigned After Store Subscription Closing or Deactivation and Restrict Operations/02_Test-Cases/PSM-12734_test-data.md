# PSM-12734 – Test data (beta, prepared 2026-11-12)

All passwords: 12345678. Helper: `node tools/psm12734_data.js find|assign|subs …` (Operator lock + complete-assign, customer subscriptions/items).

## Accounts

| Handle in test cases | Account | Stores (subscription id, mailbox, status) | Notes |
|---|---|---|---|
| `qa.psm12734.multi@` | 814092 (account no. 177087), user 806713, alias 837573 | **Store A = Albuquerque, NM 87102** – instore 920, site 1022, sub 467222, mbx 15, Active · **Store B = Anaheim, CA 92801** – instore 6, site 101, sub 467219, mbx 27199, **Deactivated by the Customer (status 6) 2026-11-12 12:07:58 UTC** · Cleveland, OH 44113 – instore 1442, site 1544, sub 467220, mbx 537, Active (spare; no known operator) | Main account for most cases |
| tj@ (account 377) + regular sub-user **support@** (user 18026) | 377 | Anaheim mbx 22850 Active (sub 305, unchanged) · **Atlanta, GA 30341** – instore 1146, site 1248, sub 467223, mbx 104, **Deactivated by the Customer (status 6) 2026-11-12 12:26:27 UTC** – Operator atlanta-admin@ (API login OK) | TC-63 only; tj@'s Anaheim mailbox and Zapier setup untouched |
| `qa.psm12734.single@` | 814091, Anaheim mbx 25533, sub 467218 | Active (closed by Operator and reopened by Manager on 2026-11-11) | TC-47, TC-56 |

## Items

| Barcode | Item id | Store | Assigned (UTC) | Role in the cases |
|---|---|---|---|---|
| 859123 | 6182319 | Store B (Anaheim) | 2026-11-12 12:02 (before the deactivation) | "Item assigned BEFORE the deactivation": after the deactivation its last status is 9 (automatic Discard request) – TC-09, TC-16, TC-30, TC-33, TC-58, TC-75–TC-78 |
| 116484 / 116485 / 116486 | 6182449 / 6182450 / 6182451 | Store A (Albuquerque) | 2026-11-12 12:07 | The 3 active Store A items – TC-01, TC-06, TC-14, TC-31… |

## Operators

| Store | Site | Operator | How to log in |
|---|---|---|---|
| Anaheim (Store B) | 101 | anaheim-admin@softxpertdev.com | Web login or API |
| Albuquerque (Store A) | 1022 | albuquerque-admin@softxpertdev.com ("Mini Me") | The web login form doesn't move on; log in via API (`POST /operators/actions/auth`) and set `localStorage.auth_token` (+ `auth_token_date`) in the Operator app |

## Still to prepare

| Needed for | What | Blocked by |
|---|---|---|
| Most cases | 3 items assigned to Store B (Anaheim) **after** the deactivation (1 letter, 2 packages) | PSM-12698 on beta (assigning to a deactivated subscription); Anaheim pending items are available at site 101 (lock + complete-assign) |
| TC-10 / TC-71 | Store C (unsubscribed address) with an item, and an active Store C for the stale-tab case | PSM-12698; an operator for the Store C site |
| TC-11 / TC-46 | A store subscription closed by the Operator, with items assigned after closing | PSM-12698 |
| TC-13, TC-42 (Suspended part), TC-49 | Suspended account with a deactivated store | **Blocked**: guyst.victor@ (596879) has one suspended subscription (store 1335, mbx 242) and "Add Address" is disabled for a suspended account (checked 2026-11-12); no other way to suspend a multi-store account on beta |
| TC-63 | Item assigned to the regular sub-user support@ (user 18026) at Atlanta after the deactivation | PSM-12698 (Atlanta recipients are no longer returned by the Operator alias search once the address is deactivated) |
| TC-38–TC-44 | Automation rules on the multi account | Set at execution start (rules act on new items, so they must be on before the post-deploy assignments) |
| TC-57–TC-59 | Disposable copy of the multi setup (account gets closed) | PSM-12698 |
| TC-62 | HIPAA enabled on Store B | Manager (Super Admin / Support Admin) |
