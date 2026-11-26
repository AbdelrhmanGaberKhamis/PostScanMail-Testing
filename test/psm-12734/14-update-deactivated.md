Target: https://appbeta.postscanmail.com/login
Type: PSM-12734 update re-test — customer-deactivated address; items before vs after; responsive + transfer message
env: beta
Read test/psm-12734/12-update-common.md first.
Account qa.psm12734.opclose@softxpertdev.com / 12345678 (account 814127, user 806748). Folders: Inbox 625662, QA12734 625664.
Anaheim, CA (mbx 37136, sub 467281) deactivated by the customer 2026-11-25 14:19:14 UTC (auto Discard submitted for older items).
- BEFORE: 859628, 859621 (Discard pending since the deactivation)
- AFTER: 860343, 860344
- Albuquerque, NM (mbx 229) Active: 116516 (eligible, comparison)

## A. Per-item matrix (UI) — 859628, 860343, 860344, 116516
Same action list as the common rules: star, Move To (+undo), Download, Email PDF, Open & Scan, Forward, Discard, Shred, Pickup, Return, Transfer (record exact message — D64), Consolidate, Rescan, Summarize, Trash.
## B. TC-77 mixed old/new — tick 859628 + 860343 + 116516 → Open & Scan → Please Confirm count/text → Cancel. Tick 859628 + 860343 → Star → both starred? (undo).
## C. TC-73 / D65 — DevTools device 768×1024 and 1280×800: inbox row of 860343 (address pill, barcode, date readable?) + open the Action Not Allowed dialog; screenshot both widths.
Report: matrix table + screenshots + UTC times.
