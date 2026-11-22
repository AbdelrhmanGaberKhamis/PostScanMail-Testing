Target: https://operatorbeta.postscanmail.com/
Type: PSM-12437 sorting, pagination, selection (Zephyr PSM-T38223..)
env: beta

# 03 — Sorting, pagination, selection (read-only; never press Discard or confirm a Discard dialog)
Log in as operator_admin, open Reports → Closed Accounts at 1440x900. Watch the network: each sort click sends GET …/service-sites/101/accounts with sort_by/sort_order.

## TC-24 (PSM-T38227) default sort
1. Right after opening: Closing Date header shows the arrow; dates on page 1 go oldest → newest; "New Items After Closing" has no arrow (request: sort_by=125, sort_order=asc).

## TC-20 (PSM-T38223) ascending by new items
1. Click "New Items After Closing" twice (1st = desc, 2nd = asc). Page 1, ascending arrow.
2. Values never decrease top→bottom; first rows are 0. Request sort_by=183&sort_order=asc.

## TC-21 (PSM-T38224) descending by new items
1. Click "Closing Date", then "New Items After Closing" once → descending (sort_by=183&sort_order=desc).
2. Values never increase; first row = the highest count in the report (11 expected on 2026-11-04; record the actual).

## TC-22 (PSM-T38225) sort across pages
1. Descending by the new column; note the last value V on page 1.
2. Go to page 2: first value ≤ V and page 2 is also descending.

## TC-23 (PSM-T38226) sort + search
1. Type "mona" in search → only rows matching "mona".
2. Click "New Items After Closing" → filtered rows sorted desc, "mona" still in the field; click again → asc, no row outside the search appears.
3. Clear the search.

## TC-25 (PSM-T38228) sort resets after leaving
1. Sort by the new column (desc). Click "Mail" in the top menu, then back to Reports → Closed Accounts.
2. The report is Closing Date ascending again, new column without arrow.

## TC-26 (PSM-T38229) other columns still sort
1. Click "New Items After Closing", then "Total mail items" → sorted by Total (desc first), arrow on Total.
2. Click "Business Name", then "Closing Date" → each sorts by that column, arrow follows.

## TC-29 (PSM-T38232) pagination
1. Pagination shows the pages (about 4) with 20 rows per page. Click page 2, then the last page, then page 1: each page loads; every row has both counts.

## TC-30 (PSM-T38233) selection
1. Tick the first two rows → "Discard Selected (2)" enabled. Untick one → "(1)".
2. Tick the header checkbox → all rows on the page ticked, counter = rows on the page.
3. Untick the header checkbox → "Discard Selected (0)" disabled. Do NOT click Discard Selected.
