Target: https://operatorbeta.postscanmail.com/
Type: PSM-12437 UI, layout and Figma (Zephyr PSM-T38204..)
env: beta

# 01 — UI, layout, Figma (read-only; never press Discard)
Log in once as operator_admin, open Reports → Closed Accounts at 1440x900, then run every scenario. Read-only.

## TC-01 (PSM-T38204) "New Items After Closing" column
1. Verify a header with the exact text "New Items After Closing".
2. On page 1 every row shows a whole number (0 or more) in that column; no blank / "null" / "undefined".

## TC-02 (PSM-T38205) column order
1. Header order left→right: checkbox, Mailbox, Area ID, Customer, Business Name, Closing Date, Total mail items, New Items After Closing, then the Discard button column.

## TC-03 (PSM-T38206) Total mail items header unchanged
1. The header reads exactly "Total mail items" (not "Mail Items") and is still sortable (click it once: sort arrow appears; then click "Closing Date" twice to go back to Closing Date ascending).

## TC-04 (PSM-T38207) 0 grey, not a link
1. Search 22446 → row "Mina Kim" New Items After Closing = 0.
2. The 0 is grey (compare its computed color with a >0 value), not underlined; hovering shows no pointer cursor; clicking it opens nothing (URL unchanged, no popup/new tab).

## TC-05 (PSM-T38208) counts aligned
1. Search 20666 → "Samir Chehade" Total mail items 16, New Items After Closing 11, each value under its own header in the same row.

## TC-06 (PSM-T38209) header does not wrap; 3-digit totals fit
1. Clear search. At 1440x900 the "New Items After Closing" header is on one line, not cut, not overlapping "Total mail items".
2. Search 31013 → Total 187 shown fully (3 digits) without wrapping/overlap (do NOT press Discard).
3. Click the "New Items After Closing" header twice: the sort icon fits without wrapping the header.

## TC-07 (PSM-T38210) sort indicator
1. Clear search. Click "New Items After Closing" → its header shows the same arrow style as other sortable columns (descending) and Closing Date loses its arrow.
2. Click it again → arrow flips (ascending). 3. Click "Closing Date" → arrow moves to Closing Date.

## TC-31 (PSM-T38234) layout unchanged apart from the new column
1. Title "Closed Accounts" with "?" help icon, "Mailbox or Name" search, "Discard Selected (0)", grid, pagination all present.
2. Hover "?" → tooltip text as in the common facts.
3. Existing columns keep values/links (Mailbox and Customer are links to the customer) — only "New Items After Closing" is new.

## TC-64 (PSM-T38266) a count above 0 is not clickable
1. Search 20666. Hover the value 11: no link pointer. Click it: nothing opens (no popup, no new page/tab), URL stays /reports/closed-accounts, no network request or console error triggered by the click.

## TC-43 (PSM-T38246) Figma 1965-1010
1. Clear search, Closing Date ascending, 1440x900.
2. ui-check: image releases/R94 S1/PSM-12437 - Operator - View Mail Items Assigned After Account Closure/02_Test-Cases/figma-baselines/1965-1010_closed-accounts-report.png — mode: reference — viewport: 1440x900
  - must: title "Closed Accounts" with help icon, "Mailbox or Name" search field, "Discard Selected (n)" button at the top right of the grid
  - must: columns in order Mailbox, Area ID, Customer, Business Name, Closing Date, Total mail items, then the new-items count column, then a blue "Discard" button per row
  - must: counts above 0 in the last count column are blue, 0 is grey
  - ignore: the header text of the new-items column (Figma "Assign after closing" vs live "New Items After Closing" is an agreed rename), row data values, number of rows
3. Click a count above 0 → nothing opens (not clickable — not a defect that Figma styles it like a link).

## TC-44 (PSM-T38247) count style
1. Search 20666 → 11 shown in the Figma blue; click it → nothing happens.
2. Search 22446 → 0 shown in the Figma grey.
