Target: https://operator-prestage.postscanmail.com/
env: prestage
Facts: Operator handle operator_admin (anaheim-admin@softxpertdev.com / 12345678, Anaheim store 6, service site 101). Manager https://manager-prestage.postscanmail.com/ (helmy/1234). Developer dashboard https://ml-api-prestage.maillabs.com/developer-dashboard (admin/1234). Upload By Customer: /mail/upload-mail/customer. Assign Mail: /mail/assign-mail. Reports > Closed Accounts lists Closed accounts (use it to pick a Closed mailbox). DATA block below is filled by the orchestrator.
Each "R-x" line is one result (PASS/FAIL/BLOCKED) with Zephyr key.
Type: R94 S1 regression (prestage) — PSM-12437 smoke + PSM-12630

DATA: Accounts for this executor ONLY: count test = mailbox 15448 ("Angela Gragg", Total 4, New 0); Discard test = mailbox 22446 ("Mina Kim", Total 1, New 0). Pending is EMPTY: make assignments with Upload New Mail → Upload By Customer (/mail/upload-mail/customer), envelope image test/psm-12419/envelope-sample.png, weight 1 oz, carrier USPS. R-37TC08: upload 1 item to 15448 → New = 1, Total = 5. R-37TC11: upload 1 more → New = 2 after refresh. R-37TC15: upload 1 item to 22446 (New 1), then Discard its row → both counts 0. Writes allowed on prestage.

Page: Operator → Reports → Closed Accounts.
- R-37TC01 (PSM-T38204): a "New Items After Closing" column is shown (right after "Total mail items", before Discard).
- R-37TC24 (PSM-T38227): on open, the report is sorted by Closing Date (default), not by the new column.
- R-37TC20 (PSM-T38223) / R-37TC21 (PSM-T38224): click the new header → ascending (lowest→highest), click again → descending. Record the first 5 values each time.
- R-37TC13 (PSM-T38216): a Closed account with no items after closing shows 0.
- R-DR-PSM-12630: that 0 is shown in the system grey (same as Figma), not darker; record the computed colour; it is not a link.
- R-37TC08 (PSM-T38211): for the Closed account used in DATA, New Items After Closing = items assigned after its closing date (compare with the r1 assignments if available).
- R-37TC11 (PSM-T38214): after one more assignment to that Closed account (reserved Pending card 5) and a page refresh, its count goes up by exactly 1.
- R-37TC15 (PSM-T38218): ONLY on the Discard test account in DATA: Discard → confirm → both Total mail items and New Items After Closing become 0. Do not discard any other account.
