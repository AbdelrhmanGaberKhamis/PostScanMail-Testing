Target: https://operator-prestage.postscanmail.com/
env: prestage
Facts: Operator handle operator_admin (anaheim-admin@softxpertdev.com / 12345678, Anaheim store 6, service site 101). Manager https://manager-prestage.postscanmail.com/ (helmy/1234). Developer dashboard https://ml-api-prestage.maillabs.com/developer-dashboard (admin/1234). Upload By Customer: /mail/upload-mail/customer. Assign Mail: /mail/assign-mail. Reports > Closed Accounts lists Closed accounts (use it to pick a Closed mailbox). DATA block below is filled by the orchestrator.
Each "R-x" line is one result (PASS/FAIL/BLOCKED) with Zephyr key.
Type: R94 S1 regression (prestage) — PSM-12419 smoke + D37

DATA: Closed account for this executor: mailbox 24888 (recipients "Farooq Syed", "Chaand Brands"; closed 2022-10-24). Active account: mailbox 22850 (tj@softxpertdev.com, "Freedom Insurance Svcs, Inc." / "Thomas Ferguson"). Closed & Deleted: none known on prestage — in Manager > Customers find a Closed customer whose account info was deleted (or try mailboxes 15318 and 33657); if none found, R-TC33 = BLOCKED. Pending is EMPTY on prestage: first create 2 Pending cards via Upload New Mail (main upload / bulk upload, envelope image test/psm-12419/envelope-sample.png) and record their Mail IDs; card 1 = Closed recipient, card 2 = Active recipient. Writes are allowed on prestage.

- R-TC02 (PSM-T37977): Upload By Customer → search the Closed mailbox → red "Closed" label in the Status column.
- R-TC18 (PSM-T37993): same page, search by mailbox number finds the Closed recipient.
- R-TC04 (PSM-T37979): Assign Mail → Pending → open the reserved card → "Mailbox or Recipient Name" = Closed mailbox → recipient shown with red "Closed" + mailbox number.
- R-TC20 (PSM-T37995): same, found by mailbox number.
- R-TC25 (PSM-T38000): select the Closed recipient, Carrier USPS, Assign → toast "Mail assigned to <name> - <mailbox>.", card leaves Pending.
- R-TC24 (PSM-T37999): Upload By Customer → Closed recipient → upload one item (envelope image test/psm-12419/envelope-sample.png, weight 1 oz) → success; item visible in Mail Management for that mailbox.
- R-TC28 (PSM-T38003): after R-TC25/24, Reports → Closed Accounts still lists the account as Closed (Manager customer page status Closed).
- R-TC33 (PSM-T38008): search the Closed & Deleted mailbox (DATA) by number and name in Upload By Customer and the Assign dropdown → NOT listed.
- R-TC36 (PSM-T38011): assign the second reserved Pending card to the Active recipient (DATA) → normal toast, no "Closed" label.
- R-D37: viewport 390×844 → Assign Mail popup → search the Closed mailbox → red "Closed" and the FULL mailbox number visible (no clipping); measure the mailbox column width vs scrollWidth.
