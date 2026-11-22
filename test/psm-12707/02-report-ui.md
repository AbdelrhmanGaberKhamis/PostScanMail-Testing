Target: https://operatorbeta.postscanmail.com/
Type: PSM-12707 — Closed Accounts report UI: rows, counts, sorting, search, auth, layout (read-only)
env: beta

Read-only spec: never click Confirm in a Discard dialog. Login as operator_admin. Mailboxes used read-only: 1034, 21170, 26098, 27293, 33520, 10100, 10043, 12588 (other specs may change counts of 1034/21170 — record what you see).

## TC-02 (PSM-T38815) — row for an Unsubscribed store subscription on an Active account
1. Log in, open Reports → Closed Accounts, wait for the grid (up to 150 s; record the load time)
2. Search 1034 → expected exactly 1 row (Customer Lyle Howard / Omni Vista Holdings LLC), Closing Date 2026-05-15, Total mail items ≥ New Items After Closing ≥ 1
3. api: psm12707-op_ana.closed-report-search --param site=101 --param search=1034 → same counts; subscription_status 6, account.account_status 1

## TC-06 (PSM-T38819) — no row for a Transferred subscription
1. Search 27293 → no row (empty grid / "No closed accounts found with items to discard.")

## TC-07 (PSM-T38820) — no row for a Locked (suspended, not closed) subscription
1. Search 33520 → no row

## TC-18 (PSM-T38831) — 0 when no qualifying items remain
1. Search 26098 → the row shows Total mail items 3 and New Items After Closing 0 in the grey zero style

## TC-19 (PSM-T38832) — count not clickable at 0 or > 0
1. Search 1034 → the count is plain text (no link style, no pointer cursor); click it → nothing opens, URL unchanged
2. Search 26098 → the 0 is grey; click it → nothing happens

## TC-20 (PSM-T38833) — identify rows with new items and reach Discard without clicking the count
1. Clear search; click the "New Items After Closing" header until sorted descending → rows with the highest counts first (expected first row mailbox 12588 with ~324); each row has its own enabled "Discard" button
2. Click "Discard" on row 1 → the confirmation dialog opens; click Cancel → dialog closes, nothing changes

## TC-21 (PSM-T38834) — ascending sort across pages
1. Sort ascending by New Items After Closing → first row has the lowest value; page 2 first value ≥ page 1 last value

## TC-22 (PSM-T38835) — descending sort across pages
1. Sort descending → page 2 first value ≤ page 1 last value

## TC-23 (PSM-T38836) — default Closing Date sort on opening and after leaving and returning
1. Note the default sort indicator when the report opens; sort by New Items After Closing; open Customers; return to Reports → Closed Accounts → the report is back in its default Closing Date sort (same as on first open)

## TC-24 (PSM-T38837) — search, pagination, selection and other columns' sorting with the new rows
1. Search "Lyle Howard" → the row of mailbox 1034 is returned
2. Clear; sort by Closing Date and by Total mail items; move to page 2 and back → each works; rows of Active (e.g. 13654), Suspended (21170) and Closed accounts are all present in the grid
3. Tick 2 rows → button shows "Discard Selected (2)"; untick both (do NOT discard)

## TC-25 (PSM-T38838) — released mailbox number now held by an active customer
1. Search 10100 → exactly 1 row: the closed subscription of account 1131 (96 items); the Active holder (account 202541) is not listed

## TC-26 (PSM-T38839) — mailbox number held by two closed subscriptions
1. Search 10043 → 2 rows expected (closed accounts 1771 and 73846, each with items — 73846 got item 6185772 on 2026-11-22). If only 1 row is listed, record which account is missing and its items count.

## TC-53 (PSM-T38866) — session expired before Discard
1. Search 1034; in DevTools delete localStorage auth_token (playwright: `localstorage-delete auth_token` or eval `localStorage.removeItem('auth_token')`)
2. Click "Discard" then Confirm → expected: the API returns 401, the app redirects to the login page, nothing is discarded (verify with api: psm12707-op_ana.closed-report-search --param search=1034 that the counts are unchanged). If the app discards or shows no redirect, FAIL.

## TC-54 (PSM-T38867) — report URL without login
1. In a fresh context (clear cookies + localStorage), open https://operatorbeta.postscanmail.com/reports/closed-accounts → login page; no report data loaded; log in → portal opens

## TC-63 (PSM-T38876) — layout and labels unchanged (Figma reference)
1. Compare the report with the PSM-12437 layout: columns checkbox | Mailbox | (Area ID) | Customer | Business Name | Closing Date | Total mail items | New Items After Closing | Discard; no new status column; Active/Suspended rows look like Closed rows. Screenshot.

## TC-64 (PSM-T38877) — 1440 / 1024 / 768 px
1. Resize to 1440, 1024, 768 → no overlap, no cut text, grid usable, Discard buttons visible. Screenshot each.

## TC-65 (PSM-T38878) — mobile layout (375 × 812)
1. Resize to 375 × 812; search 1034 → the card shows Mailbox, Customer, Closing Date, Total mail items, New Items After Closing and a Discard button. Screenshot.
