# PSM-12707 — Manual smoke test (beta)

Prepared 2026-11-23 from the live beta state (report rows verified at ~11:45 UTC). Takes about 45 min. Run the steps in order: S4–S5 change counts, and S8, S10 and S12 are destructive (Discard). They only use the PSM-12707 QA accounts.

## Accounts

| Use | Login | Portal |
|---|---|---|
| Operator Admin (store 101 Anaheim) | anaheim-admin@softxpertdev.com | https://operatorbeta.postscanmail.com/ |
| Operator role (not Admin) | qa.psm12419.op@softxpertdev.com | same |
| Manager Super Admin | helmy | https://managerbeta.postscanmail.com/ |
| Customer QA-7 (for the S8 scope check) | qa.psm12707.a7@softxpertdev.com | https://appbeta.postscanmail.com/login |
| DB (read-only) | phpMyAdmin, database psm_beta_db | beta only |

Passwords: the usual beta test passwords (see CLAUDE.md). Report: **Reports → Closed Accounts** = https://operatorbeta.postscanmail.com/reports/closed-accounts. The first unfiltered load can take 60–150 s on beta, so wait.

## Test rows (store 101)

| Mailbox | Customer / login | Account | Subscription | Account status | Sub status | Closing Date | Report now (Total/New) | Items (id / barcode) |
|---|---|---|---|---|---|---|---|---|
| 10774 | QA12707 B3 / qa.psm12707.b3@ | 814120 | 467269 | 1 Active | 5 Deactivated (operator) | 2026-11-22 16:07:14 | 4 / 0 | 6185757–6185760 / 860369–860372 |
| 22064 | QA12707 A7 / qa.psm12707.a7@ | 814113 | 467253 | 1 Active (Albuquerque mailbox 141 Active) | 5 Deactivated | 2026-11-22 16:06:03 | 2 / 0 | 6182342, 6182343 / 859146, 859147 |
| 10251 | QA12707 B8 / qa.psm12707.b8@ | 814123 | — | 0 Closed (Manager) | 0 Closed | 2026-11-22 16:14:32 | 2 / 0 | 6185767, 6185768 |
| 28323 | QA12707 B5 / qa.psm12707.b5@ | 814124 | — | 0 Closed | 6 Unsubscribed | 2026-11-22 15:22:47 (D1) | 2 / 1 | 6185780, 6185781 |
| 26453 | QA12707 A4 / qa.psm12707.a4@ | 814108 | 467245 | 1 Active | 6 Unsubscribed (Manager) | 2026-11-23 09:33:53 | 2 / 0 | 6185761, 6185762 + 6182341 (pending Discard, not counted) |
| 27293 | — | — | — | — | 4 Transferred | — | must NOT be listed | — |
| 33520 | — | 526435 | — | 1 Active | 2 Locked | — | must NOT be listed | — |

Status codes: account_status 0 Closed, 1 Active, 2 Suspended. subscription_status 0 Closed, 1 Active, 2 Locked, 4 Transferred, 5 Deactivated, 6 Unsubscribed. mail_operation: operation_id 14 = Assign, 10 = Discard (Recycle); last_status_id 60 = Assign Complete, 9 = Recycle Pending, 12 = Recycle Complete. action_log: 40 = Discard requested, 41 = Discard completed.

## DB queries (replace the placeholders)

**Q1 — subscription and account state**
```sql
SELECT s.id sub_id, s.account_id, s.instore_id, s.subscription_status, s.deactivated_at,
       a.account_status, a.closed_at
FROM account_instore_subscription s JOIN account a ON a.id = s.account_id
WHERE s.account_id = (SELECT account_id FROM account_instore_subscription
                      WHERE mailbox_number = '<MB>' AND instore_id = 6 LIMIT 1)
ORDER BY s.id;
```
The store-101 row has instore_id 6; the account's other stores are listed too.

**Q2 — the items behind the report counts**
```sql
SELECT i.id, i.barcode, i.assigned_at, lmo.operation_id AS last_op, lmo.last_status_id AS last_status,
       (i.assigned_at > s.deactivated_at) AS is_new
FROM account_instore_subscription s
JOIN mail_operation mo ON mo.account_id = s.account_id AND mo.operation_id = 14
                      AND mo.service_site_id = 101 AND mo.last_status_id = 60
JOIN item i ON i.id = mo.mail_id AND i.is_trashed IS NULL AND i.is_deleted IS NULL
           AND i.assigned_user_alias_id IS NOT NULL
JOIN mail_operation lmo ON lmo.id = i.last_mail_operation_id
WHERE s.mailbox_number = '<MB>' AND s.instore_id = 6;
```
Expected: **Total** = rows where `last_op` ≠ 10 (items with a pending Discard are not counted, by design). **New Items After Closing** = those rows with `is_new = 1`.

**Q3 — Discard operations after a Discard**
```sql
SELECT mail_id, COUNT(*) discard_ops, MAX(last_status_id) status, GROUP_CONCAT(completed_by) completed_by, MAX(completed_at) completed_at
FROM mail_operation
WHERE account_id = <ACCOUNT> AND operation_id = 10 AND created_at >= '<DISCARD UTC TIME minus 1 min>'
GROUP BY mail_id;
```
Expected: one row per item, `discard_ops = 1`, `status = 12`, `completed_by` = the operator who clicked (188 = anaheim-admin, 107240 = qa.psm12419.op).

**Q4 — action log**
```sql
SELECT operator_id, affected_account_id, item_id, action_id, created_at
FROM action_log
WHERE id > (SELECT MAX(id) - 5000 FROM action_log)
  AND affected_account_id = <ACCOUNT> AND action_id IN (40, 41)
ORDER BY id;
```
Expected: one 40 and one 41 per item, same operator_id, at the Discard time.

---

## S1 — Open the report; unauthorized access (TC-54, TC-02, TC-23, TC-63)
1. In a private window open https://operatorbeta.postscanmail.com/reports/closed-accounts → the login page; no report data.
2. Log in as anaheim-admin@ → Reports → Closed Accounts.
3. Check the columns: checkbox | Mailbox | Area ID | Customer | Business Name | Closing Date | Total mail items | New Items After Closing | Discard. There is no status column, the "Discard Selected (0)" button is disabled, and the default sort is Closing Date.

## S2 — Which rows are listed (TC-55, TC-06, TC-07, TC-05)
Search each mailbox in "Mailbox or Name":
| Search | Expected |
|---|---|
| 10774 | 1 row (Active account, Deactivated subscription), 4 / 0 |
| 22064 | 1 row (Active account), 2 / 0 |
| 10251 | 1 row (Closed account), 2 / 0 |
| 28323 | 1 row (Closed account, Unsubscribed subscription), 2 / 1 |
| 27293 | No row ("No closed accounts found with items to discard.") |
| 33520 | No row |
DB: Q1 for each listed mailbox → status values as in the table above.

## S3 — Closing Date = first closing date (TC-12, TC-67)
1. Search 28323 → Closing Date **2026-11-22 15:22:47** (the unsubscribe D1), not 15:23:54 (the later account closure).
2. DB Q1 for 28323 → `deactivated_at` = 2026-11-22 15:22:47, `account_status` 0, `closed_at` 2026-11-22 15:23:54.

## S4 — Count goes up when mail is assigned after closing (TC-10, TC-14, TC-66)
1. Note 10774 = 4 / 0.
2. Mail → Assign Mail → Pending: pick any Pending item and assign it to recipient **QA12707 B3 / mailbox 10774**. The recipient must be selectable although the subscription is deactivated. Note the barcode.
3. Report → search 10774 → **5 / 1**. The New count is plain text: not a link, and clicking it does nothing (TC-19).
4. DB Q2 for 10774 → 5 rows; the new barcode has `is_new = 1`.

## S5 — Count goes down when the item is returned (TC-16)
1. Mail → Mail Management → Assigned Mail → search the S4 barcode → expand → **Return** → Confirm (add a comment).
2. Report → search 10774 → back to **4 / 0**.
3. DB Q2 → 4 rows again.

## S6 — Items with a pending Discard are not counted (TC-11, TC-44; by design)
1. Search 26453 → Total **2**, New 0.
2. Mail → Requests → By Customer → search 26453 → 1 Discard request (11/22) for barcode 859145, still pending.
3. DB:
   ```sql
   SELECT i.id, lmo.operation_id, lmo.last_status_id FROM item i
   JOIN mail_operation lmo ON lmo.id = i.last_mail_operation_id WHERE i.id IN (6182341, 6185761, 6185762);
   ```
   → 6182341 = operation 10 / status 9 (pending Discard, not counted); the other two = 14 / 60.

## S7 — Cancel changes nothing (TC-33)
1. Search 22064 → Discard → the dialog "Discard Account Mail Items" (title, text, Cancel / "Discard all") → **Cancel**.
2. The row is still 2 / 0. DB Q3 for account 814113 (time = now) → no rows.

## S8 — Discard on an Active account; scope, statuses, log, fee (TC-27, TC-31, TC-34, TC-35, TC-68, TC-69, TC-70) — DESTRUCTIVE
1. Write down the UTC time. Search 22064 → Discard → "Discard all" → toast "Items related to account are Discarded Successfully".
2. Search 22064 → no row.
3. DB Q3 (account 814113) → items 6182342 and 6182343: one Discard op each, status 12, completed_by 188.
4. DB Q4 (account 814113) → 40 + 41 for each item, operator_id 188.
5. DB Q1 (22064) → store-101 subscription still 5, account still 1, Albuquerque subscription still 1 (no status change).
6. Mail → Requests → Discard → search 22064 → no request was created in the queue.
7. Mailbox: log in as qa.psm12707.a7@ → the Albuquerque (mailbox 141) items are still in the inbox; Billing → statements → no new charge after the Discard time.

## S9 — Second Discard on the same row is refused (TC-47)
1. Before S8, open the report in a second tab (same login) and search 22064, so the row is visible there.
2. After S8, in the second tab (do not refresh) click Discard → confirm → red message **"Cannot recycle this account items."**.
3. DevTools → Network → recycle-account-items → **403**, code 257 "Recycle not allowed for account" (note the uuid). DB Q3 → still one Discard op per item.

## S10 — (skipped) Discard on a Closed account
Skipped: mailbox 10251 (QA12707 B8, account 814123) is reserved for TC-08 Close & Delete, so do not discard it. Discarding a Closed account was already covered by TC-29 (Pass).

## S11 — Sorting, paging, layout (TC-20, TC-21, TC-22, TC-24, TC-64, TC-65)
1. Clear the search. Click "New Items After Closing" → descending: the top row has the highest count (12588 with 324). Go to page 2 → its first value ≤ the last value of page 1. Click again → ascending; check the same way.
2. Tick 2 rows → "Discard Selected (2)" → untick both (do not discard).
3. Resize to 1440, 1024 and 768 px → no overlap; Discard buttons visible. At 768 px the search placeholder is cut ("Mailbox or Nam"), which is accepted.
4. DevTools device 375 × 812 → each card shows Mailbox, Customer, Closing Date, Total, New and a Discard button.

## S12 — Operator role can discard (TC-51) — DESTRUCTIVE
1. Log out; log in as qa.psm12419.op@ → Reports → Closed Accounts → search 10774 (4 / 0) → Discard → confirm → success.
2. DB Q3 (account 814120) → 6185757–6185760 status 12, **completed_by 107240**. Q4 → operator_id 107240.

## S13 — API negatives (optional; Postman or DevTools) (TC-58, TC-60, TC-62)
Use the operator's Bearer token (DevTools → Local Storage → auth_token) and headers `X-Client-Name: operator`, `X-Client-Type: web`, `X-Client-Version: v2.0`. Base URL https://ml-api-beta.maillabs.com/api/v2.
| Request | Expected |
|---|---|
| POST /operations/actions/recycle-account-items `{"account_ids":[600811]}` (fully active customer) | 403 code 257 |
| same without a token | 401 code 32 |
| same body `{"account_ids":[]}` | 422 code 19 "account ids field is required" |
| GET /service-sites/101/account-store-subscriptions?page=1&sort_by=99999&sort_order=asc | 422 |
| any call with a logged-out token | 404 code 12 "Invalid token" (accepted) |

## Known, accepted (do not report)
- Items with a pending Discard are not counted, and a row with only pending items is hidden.
- A revoked token gets 404 code 12, not 401.
- Search placeholder cut at 768 px.
- An item assigned in the same second as the closing is not counted as new.
- A lock already held by another operator returns 200 with empty data.
- Two parallel Discards both return 200 (no duplicate operation).
- No Activity Log screen in the Operator portal; a Manager Remote Login discard is logged as operator "Psm support" (1940).
- Not testable on beta: Payment Issue accounts, Close & Delete, blocked operators, pending close requests, the Operator mobile app.
