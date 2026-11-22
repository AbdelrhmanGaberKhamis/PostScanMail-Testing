Target: https://operatorbeta.postscanmail.com/
Type: PSM-12534 blocked closures + auth/authz/API negatives — TC-06, 47, 09, 07, 41, 42, 43, 50, 51, 52, 53, 54
env: beta

# 02 — ta1 (never closed) and ta7 (stateful — run in order)
ta1 = qa.psm12534.a1@softxpertdev.com, account 814095, Anaheim mailbox 33885, subscription 467229. Items: 859245 Scan · 859246 Shred · 859247 Discard · 859248 pending AUTOMATED shipment · 859249–859252 none.
ta7 = qa.psm12534.a7@softxpertdev.com, account 814105, mailbox 35778, subscription 467240, item 859136 with Scan op 20814974.
After EVERY negative: api: psm12534-op_ana.item-by-barcode(barcode=859245) and (barcode=859248) → account_status still 1, subscription 1, requests unchanged. ta2's subscription 467233 (account 814099) must also stay active (check item 859253).

## Baseline
1. api: psm12534-op_ana.item-by-barcode for 859245, 859246, 859247, 859248, 859249, 859253 → record.

## TC-06 (PSM-T38277) UI close blocked by the automated shipment
1. operator_admin → Customers → 33885 → "Close Account" → reason "QA blocked" → Confirm → expect a blocking error (record the text); the account stays Active; all items unchanged vs the baseline.

## TC-47 (PSM-T38319) API 403 / 188
1. api: psm12534-op_ana.close(account_id=814095, subscription_ids=[467229], reason=QA blocked) → expect 403 with error code 188; nothing changed.

## TC-09 (PSM-T38280, regression) rejected closure not in the report
1. Reports → Closed Accounts, search 33885 → no row.

## TC-07 (PSM-T38278) in-progress operation blocks the closure (ta7)
1. api: psm12534-op_ana.lock-operation(op_id=[20814974]) → 200 (the Scan of 859136 is now in progress).
2. operator_admin → Customers → 35778 → Close Account → reason → Confirm → expect a blocking error; record the text and the API response from the network log. api item-by-barcode 859136 → unchanged; account_status 1.

## TC-41 (PSM-T38312) expired session
1. Open the 33885 profile, remove localStorage auth_token in the page (simulated expiry), click "Close Account" → Confirm → expect a redirect to login / 401; the account stays Active.

## TC-42 (PSM-T38313) logged-out deep link
1. Fresh context (no session): open https://operatorbeta.postscanmail.com/reports/closed-accounts → expect a redirect to the login page, no data shown.

## TC-43 (PSM-T38314) other-store operator
1. Log in as operator_atlanta → Customers → search 33885 and "A1PSM12534" → not found; it cannot be closed.

## TC-50 (PSM-T38322) no token
1. api: psm12534-noauth.close(account_id=814095, subscription_ids=[467229], reason=x) → 401.

## TC-51 (PSM-T38323) another store's operator token
1. api: psm12534-op_atl.close(account_id=814095, subscription_ids=[467229], reason=x) → rejected (401/403/404); nothing closed.

## TC-52 (PSM-T38324) customer token
1. api: psm12534-cust_a1.close(account_id=814095, subscription_ids=[467229], reason=x) → rejected (401/403); api: psm12534-cust_a1.recycle-account-items(account_ids=[814095]) → rejected; nothing changed.

## TC-53 (PSM-T38325) subscription of another account
1. api: psm12534-op_ana.close(account_id=814095, subscription_ids=[467233], reason=x) → rejected (4xx); ta2 (item 859253) and ta1 both stay active.

## TC-54 (PSM-T38326) missing ids
1. api: psm12534-op_ana.close-no-ids(account_id=814095, reason=x) → 422 with a validation error for account_store_subscription_ids.
