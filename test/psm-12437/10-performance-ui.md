Target: https://operatorbeta.postscanmail.com/
Type: PSM-12437 performance in the browser (Zephyr PSM-T38262..65) — target ≤ 5 s (assumed)
env: beta

# 10 — Performance (read-only). Measure with the network log / performance timing; record numbers in ms.

## TC-60 (PSM-T38262) first page load
1. Log in as operator_admin. Open https://operatorbeta.postscanmail.com/reports/closed-accounts (in-app navigation: Reports → Closed Accounts).
2. Record the GET …/service-sites/101/accounts duration and the time until rows are visible. Repeat 3 times with F5 (after the SPA has booted — exclude the logo splash; record the splash time separately). Each ≤ 5 s.

## TC-61 (PSM-T38263) sort by the new column
1. Click "New Items After Closing" (desc) → record the request time and time until the sorted grid shows; click again (asc) → same. Each ≤ 5 s.

## TC-62 (PSM-T38264) search + sort
1. With the new column sorted, type "mona" → time from typing stop (≈500 ms debounce) to the filtered grid ≤ 5 s; record the request time.

## TC-63 (PSM-T38265) Customers list still fast
1. Click "Customers" in the top menu → record the accounts request time and time until rows show (≤ 5 s).
2. Sort the Customers list by one column, then search 29590 → each ≤ 5 s, expected rows, no error.
