Target: https://operatorbeta.postscanmail.com/
Type: PSM-12437 authentication, authorization, multi-store (Zephyr PSM-T38237..41, 38235, 38236)
env: beta

# 07 — Auth / authz / store scoping (read-only; never press Discard)

## TC-34 (PSM-T38237) report URL without login
1. In your fresh session (no login yet) open https://operatorbeta.postscanmail.com/reports/closed-accounts → no report data; the Operator login page is shown (wait through the splash).
2. Log in as operator_admin → login succeeds (record where it lands).

## TC-35 (PSM-T38238) expired session
1. Open Reports → Closed Accounts. Delete the auth token from localStorage (find the key holding the bearer token, e.g. auth_token/token; record the key name, never the value) — do not touch cookies of other sites.
2. Click the "New Items After Closing" header → expect the accounts request 401 and a redirect to the login page, no data. Record what happens.
3. Log in again as operator_admin.

## TC-36 (PSM-T38239) Back after logout
1. Open the report, then the user menu (top right "anaheim admin") → Logout → login page.
2. Browser Back → report data must not be shown (login page stays or comes back).

## TC-37 (PSM-T38240) only own store's accounts
1. Log in, open the report, search 63 (a Closed account of another store, service site 1022, account 688208) → that account is not listed (rows of store-101 accounts with "63" in the mailbox/name may appear — check none is account 688208 / is from another store).
2. Search 91 (account 178's mailbox at store 1022) → account 178 is NOT listed under mailbox 91.

## TC-38 (PSM-T38241) Mailbox session cannot open the Operator report
1. In the same browser session open https://appbeta.postscanmail.com/login and log in as mailbox_user (abdelrhman@softxpertdev.com) → inbox. Close popups.
2. Open https://operatorbeta.postscanmail.com/reports/closed-accounts → if you are still logged in to the Operator from earlier, log out of the Operator first, then repeat; expected: the Operator login page, no report data (the Mailbox session gives no access).

## TC-32 (PSM-T38235) multi-store account counts only store-101 items
1. Log in as operator_admin, open the report, search 13973 → exactly one row for account 178 with the store-101 mailbox 13973, Total 1 / New 1 (the item assigned at store 101 on 2026-11-04).
2. api: psm-operator.closed-accounts(site=101,page=1,sort_by=125,sort_order=asc,search=13973) → items_count 1, new_items_after_closing_count 1, latest_account_store_subscription.mailbox_number = 13973.
3. Note: account 178 has no items at stores 1022/1248, so "other store's items not counted" can only be shown as count = store-101 items only; record PASS/FAIL on that basis.

## TC-33 (PSM-T38236) Discard on a multi-store account
BLOCKED — no multi-store Closed account has items at another store, and items cannot be seeded at another store with this operator (store 101 only). Do not discard 13973.
