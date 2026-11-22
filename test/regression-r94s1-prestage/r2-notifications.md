Target: https://operator-prestage.postscanmail.com/
env: prestage
Facts: Operator handle operator_admin (anaheim-admin@softxpertdev.com / 12345678, Anaheim store 6, service site 101). Manager https://manager-prestage.postscanmail.com/ (helmy/1234). Developer dashboard https://ml-api-prestage.maillabs.com/developer-dashboard (admin/1234). Upload By Customer: /mail/upload-mail/customer. Assign Mail: /mail/assign-mail. Reports > Closed Accounts lists Closed accounts (use it to pick a Closed mailbox). DATA block below is filled by the orchestrator.
Each "R-x" line is one result (PASS/FAIL/BLOCKED) with Zephyr key.
Type: R94 S1 regression (prestage) — PSM-12619 notifications + PSM-12603
Requirement: NO notification (no New Mail email, no PushNotificationEvent, no in-app) when mail is assigned to a Closed account; Active accounts unchanged.

DATA: Closed account for this executor: mailbox 17733 ("Jonathan Lambert", closed 2024-01-24). Active account: mailbox 22850 ("Thomas Ferguson", tj@softxpertdev.com). Pending is EMPTY: make the two assignments with Upload New Mail → Upload By Customer (/mail/upload-mail/customer): upload one item (envelope image test/psm-12419/envelope-sample.png, weight 1 oz) to "Jonathan Lambert" 17733 and one to "Thomas Ferguson" 22850, carrier USPS; record the UTC time and the Mail ID of each. Writes allowed on prestage.

- Use the assignments made by the r1 executor (times/items given in DATA) OR make your own: assign the reserved Pending card 3 to the Closed recipient and card 4 to the Active recipient (Carrier USPS) and record the UTC times.
- R-TC31 (PSM-T38006): developer dashboard → Logs > Email, Subject "New Mail", window around the Closed assignment → NO email for that item.
- R-TC32 (PSM-T38007) and R-DR-PSM-12603: Logs > Queued Events, Event Name "PushNotificationEvent", same window → NO event with that item id / Closed user.
- R-TC93 (PSM-T38271): for the Active assignment → one "New Mail Delivered" email (Success) and its PushNotificationEvent, as before.
