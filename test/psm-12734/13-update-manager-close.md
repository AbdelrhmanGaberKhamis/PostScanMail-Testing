Target: https://appbeta.postscanmail.com/login
Type: PSM-12734 update re-test — Manager closed ONE subscription of a multi-address account; items before vs after; plus Anaheim deactivated
env: beta
Read test/psm-12734/12-update-common.md first.
Account qa.psm12734.multi@softxpertdev.com / 12345678 (account 814092, user 806713). Folders: Inbox 625627, QA12734 625663.
- Albuquerque, NM (mbx 15, sub 467222) — CLOSED from the Manager (Close Account → only Albuquerque ticked → Deactivate subscription) on 2026-11-26 14:06:46 UTC. Account stays Active.
  - BEFORE: 116521 (assigned 14:01:53 today), 116517, 116519, 116520 (11-25)
  - AFTER: 116522 (assigned 14:07:02)
- Anaheim, CA (mbx 27199) — deactivated by the customer 2026-11-25 14:26:24 UTC. AFTER items: 860536, 860537, 860541 (assigned today 14:01:55), 860542 (today 14:07:03).
- Cleveland, OH (mbx 537) Active.

## A. Per-item matrix (UI) — items 116521, 116517 (before) · 116522 (after) · 860541, 860542 (Anaheim after)
For each: star, Move To QA12734 (+undo), Digital & Scan Settings → Download, Email PDF Copy; then Open & Scan, Forward, Discard, Shred, Mail Handling → Pickup / Return / Transfer / Consolidate (if listed), Rescan, Summarize Mail, Move to Trash — record each (see common rules).
## B. TC-31/TC-77 mixed selection — tick 116521 + 116522 + 860541 → Open & Scan → record the Please Confirm count/text → Cancel. Then tick 116522 + 860542 only → Star (bulk if available) and Move To → expected both processed.
## C. TC-23 Consolidate / TC-29 Trash on 116522: record exact behaviour.
## D. Manager view: https://managerbeta.postscanmail.com (helmy/1234) → /dashboard/customers/814092 → screenshot the Albuquerque card status + "Deactivated Subscriptions" tab.
Report: matrix table + screenshots + UTC times.
