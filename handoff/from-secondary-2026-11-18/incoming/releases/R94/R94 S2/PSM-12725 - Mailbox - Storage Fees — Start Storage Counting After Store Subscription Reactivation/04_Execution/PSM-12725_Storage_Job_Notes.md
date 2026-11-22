# PSM-12725 – How storage is tested on beta (findings, 2026-11-18)

## New column: `item_mail.storage_started_at` (datetime)

- **Added by this release:** On beta only 5 items have it set, all from 16–18 Nov 2026.
- **Meaning:** The moment storage counting starts for the item.
  - Items assigned while the account/subscription was closed: set to the **reopen/reactivation time**. Example: item 6183551 (barcode 859955) was assigned 16 Nov 17:33 to account 814116 while Closed; the account was reopened 18 Nov 09:40:37 (`AccountController@reopenAccount`, admin 15), and `storage_started_at` = 18 Nov 09:40:31.
  - Item 6184225 (barcode 859970, account 814095): closed 07:58, assigned 08:04, reopened 08:12:22, `storage_started_at` 08:12:15.
  - Items assigned before closing: `storage_started_at` equals the assignment time (e.g. 6183208, 6183547, 6183549).
- **`item_mail.last_renewal_date`:** Appears to be the end of the free period (start + the plan's/store's free days): +3, +14, +21 days seen.
- **No index:** `WHERE storage_started_at IS NOT NULL` over all of item_mail timed out (60 s). DB checks must filter by item id.

## The job: Developer Dashboard → Commands → Renew Storage

- **Form:** `accountId` (optional number), `date` (datetime-local, UTC), button **Renew**. Empty accountId = all accounts.
- **Approval:** Runs need the tester's approval every time (memory rule); all-accounts runs especially.
- **Results:** Jobs → **Storage Renewal** (`/developer-dashboard/storage-renewal`), filterable by from/to date, account id, uuid. One run = one uuid. Per item it logs:
  - `storage clock_source=storage_started_at effective_storage_start=2026-11-18 00:00:00 assigned_at=… item_mail_id=…` (or `clock_source=assigned_at` for normal items)
  - `getStoredItemPrice found planId: 9716, for barcode: …, on date: 2026-12-02 23:59:59 !` then `storage cost is: 0.05 $`
- **What this proves:**
  - **AC-02 / AC-G02:** counting uses `storage_started_at` (reopen/reactivation) when set, else `assigned_at`.
  - **AC-G01:** the start is truncated to midnight UTC, so the reactivation day is day 1.
  - **AC-G03:** the plan and price are looked up per day ("found planId … on date …").
  - **AC-04:** 14 free days observed (start 18 Nov → first charged day 2 Dec on plan 9716 / Store 6).
- **Charges stored in:** `account_item_mail_storage` (account_id, item_mail_id, days_in_storage, service_id 17).

## Performance baseline (all accounts)

- **Log history before today:** 74 rows, manual runs only (29 Sep – 18 Nov). No scheduled 06:30 run is logged on beta. Single-account runs take 0–2 s; one took 212 s (account 688208, 5 Nov).
- **Approved run 1 (release branch on beta):** submitted 2026-11-18 12:23 UTC, accountId empty, date 2026-11-18T12:23. Run uuid `ec87b500-e34a-11f1-a2e9-dd4a204ffe99`, first log line 12:23:56. Result: _(filled in below when finished)_
- **Run 2 (master, without this task):** **waiting for the tester's approval** after the release is merged to master. Same command, same parameters, compare durations. The performance test cases (TC-44, TC-45) stay at the **end** of the list until then.

## Test data warnings

- Account **814116** (`abdelrhman+02@`), used as the "closed" role in `environments/beta.json`, was **reopened on 18 Nov 09:40** by admin 15. The closed role needs a new account.
- Other testers (admin 15) are reopening accounts and running storage on beta today, so use dedicated accounts for this story.
