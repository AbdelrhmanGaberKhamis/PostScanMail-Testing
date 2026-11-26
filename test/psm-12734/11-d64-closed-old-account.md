Target: https://appbeta.postscanmail.com/login
Type: PSM-12734 — D64 re-check: requests available on items assigned BEFORE vs AFTER the Manager closed an old multi-user account
env: beta

Account 377 (old, 2013) — main user tj@softxpertdev.com / 12345678 (user 465). Other mailbox users: support@softxpertdev.com (18026), mollylgreene@, testingmore@, connectwithno@.
The Manager closed the account (Anaheim sub 305, mbx 22850) on 2026-11-25 15:42:09 UTC.
- BEFORE closing: 860345 (id 6185733, recipient "T.J. Ferguson", main user) and 860346 (6185734, recipient "Freedom Insurance Services, Inc.", sub-user support@) — assigned 15:39 UTC.
- AFTER closing: 860538 (6186371, "T.J. Ferguson") and 860539 (6186372, "Freedom Insurance Services, Inc.") — assigned 15:44 UTC.
Read only: do NOT confirm any request that would really be created. If a request dialog opens with a real form (not "Action Not Allowed"), record "available" + the dialog title, then Cancel/close it. Never click a final Submit/Confirm.

## D64 check (do for each of the 4 items, one at a time)
1. Closed-account users cannot log in (tj@ / support@ get "Invalid email or password" — recorded, do not retry). Instead log in to https://managerbeta.postscanmail.com/ as manager_super_admin (helmy / 1234) → open https://managerbeta.postscanmail.com/dashboard/customers/377 → top green "Remote Login" (account holder) → a new tab opens the customer Mailbox (remote login can stick on /login — retry once). Record the landing page. Go to the inbox; if the closed account lands elsewhere, record the page + screenshot and look for the items there. If the item rows are not visible, search the barcode.
2. Tick only the item's checkbox. Open every menu that offers a request — Mail Handling ▾ (Forward, Pickup, Transfer, Return to Mailroom/Sender, Consolidate, …), Open & Scan / Scan, Discard, Shred, Move To ▾, star (Favorite), Download/Email PDF if offered.
3. For EACH action record exactly one of: "hidden/disabled", "available (dialog title)", or "Action Not Allowed — <exact message text>". Screenshot the Transfer result for each item (tc-d64-<barcode>-transfer.png) and any message that differs between items.
4. Undo anything that changed (unstar, move back to Inbox).

If 860346 / 860539 (sub-user support@ items) are not visible to the account holder, go back to the Manager customer page → Users & Recipients → the "Remote Login" of "Freedom Insurance Services, Inc." (support@softxpertdev.com) and check them there.

## Report
A table: action × item (860345 before/main, 860346 before/sub-user, 860538 after/main, 860539 after/sub-user) with the exact message for each cell. Call out specifically the Transfer message for before vs after items.
