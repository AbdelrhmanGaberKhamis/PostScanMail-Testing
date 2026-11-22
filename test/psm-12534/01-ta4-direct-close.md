Target: https://operatorbeta.postscanmail.com/
Type: PSM-12534 main direct closure (TA-4) — TC-34, 36, 08, 01, 45, 02, 03, 04, 05, 10, 58, 60, 37, 56, 11, 27, 65, 29, 49, 38
env: beta

# 01 — Direct operator closure of ta4 (stateful — run in order, in one session)
Account ta4 = qa.psm12534.a4@softxpertdev.com, account 814102, Anaheim mailbox 29657, subscription 467237, alias 837583, user 806723.
Items: 859124 Scan pending · 859131 Shred pending · 859132 customer Discard (Recycle Pending) · 859125, 859133, 859134, 859135 no request. Do NOT discard ta4 (spec 10 uses it).

## Baseline
1. api: psm12534-op_ana.item-by-barcode for 859124, 859131, 859132, 859125, 859133, 859134, 859135 → record last_mail_operation (operation_id / last_status_id / cancellation) and the mail_operations count of each. Account status 1, subscription status 1.

## TC-34 (PSM-T38305) + TC-36 (PSM-T38307) Close dialog, Cancel
1. Log in as operator_admin → Customers → search 29657 → open the "QA A4PSM12534" profile.
2. Click "Close Account" → dialog with a reason field and Confirm / Cancel; record the full dialog text (TC-36: it must NOT promise automatic recycling/discarding of mail items — if it does, TC-36 FAILS).
3. Click Cancel → the dialog closes and the account stays Active (api item-by-barcode 859125 → account_status 1).

## TC-08 part 1 (PSM-T38279, regression) not in the report before closure
1. Reports → Closed Accounts, search 29657 → no row.

## TC-01 (PSM-T38272) + TC-45 (PSM-T38317) Close directly
1. Customers → 29657 profile → "Close Account" → reason "QA PSM-12534 closure" → Confirm.
2. Expect the success message "Account [QA A4PSM12534 - 29657] has been closed." (record the exact text). Network: POST …/accounts/814102/account-store-subscriptions/actions/close → 200 with success (TC-45: record status and body).
3. Reload → status Closed.

## TC-02, 03, 04, 05, 10, 58, 60 (PSM-T38273 / 38274 / 38275 / 38276 / 38281 / 38330 / 38332) item results
1. api: psm12534-op_ana.item-by-barcode for all 7 barcodes. Expect: 859124 Scan CANCELED (not pending); 859131 Shred CANCELED; 859132 Discard STILL Recycle Pending (last_status_id 9, not canceled); 859125 / 859133 / 859134 / 859135 have NO new operation_id 10 entry and the same status as the baseline. account_status 0, subscription_status 5.
2. TC-60: exactly one pending operation remains for the account (the Discard on 859132); the closure created no Recycle.
3. TC-58 note: ta4 has Scan, Shred and Discard (no Pickup / manual shipment) — record which request types were covered.

## TC-08 part 2, TC-37 (PSM-T38308), TC-56 (PSM-T38328), TC-10 — Closed Accounts report (regression)
1. Reports → Closed Accounts, search 29657 → one row: Mailbox 29657, Customer "QA A4PSM12534", Closing Date = today, Total mail items = 7 (every item still at the store), New Items After Closing = 0.
2. api: psm12534-op_ana.closed-accounts(site=101, search=29657) → items_count 7, new_items_after_closing_count 0.

## TC-11 (PSM-T38282) New Items After Closing
1. api: psm12534-op_ana.lock-operation(op_id=[20814953]) → 200; api: psm12534-op_ana.complete-assign(op_id=[20814953], user_id=806723, alias_id=837583) → 200 (item 859263).
2. Closed Accounts, search 29657 → New Items After Closing = 1, Total = 8.

## TC-27 (PSM-T38298) Activity log
1. Find the operator activity / action log for 29657 (Reports, or the customer profile's log/history) → a closure entry by anaheim-admin with the reason; no Recycle/Discard entries created by the closure. If the Operator app has no such log, check the Manager customer profile → "Activity Log" tab (https://managerbeta.postscanmail.com/dashboard/customers/814102).

## TC-65 (PSM-T38337) closure email
1. Log in to the developer dashboard (dev_dashboard) → Logs → Email, search qa.psm12534.a4@softxpertdev.com → the closure email sent at closure time. Open it: it must not say items will be recycled/discarded automatically. Record subject and body.

## TC-29 (PSM-T38300) + TC-49 (PSM-T38321) already closed
1. Operator: Customers → 29657 profile → record whether "Close Account" is still offered; if it is, try it → expect an "already closed" style error and no change.
2. api: psm12534-op_ana.close(account_id=814102, subscription_ids=[467237], reason=QA again) → expect a 4xx rejection; record code and message. Run the same on the pre-release closed account: close(account_id=814090, subscription_ids=[467217], reason=QA again) → 4xx.

## TC-38 (PSM-T38309) Closed Accounts at 1024 and 768 px
1. Resize to 1024×768, open Closed Accounts, search 29657 → row and counts fully visible and readable (screenshot). Repeat at 768×1024.
