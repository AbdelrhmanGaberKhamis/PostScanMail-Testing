Target: https://ml-api-beta.maillabs.com/developer-dashboard
Type: PSM-12419 — UPDATED requirement: no notification at all for Closed accounts; Active unchanged (beta, read-only checks)
env: beta

# 13 — Notifications for mail assigned to Closed vs Active accounts

Requirement (new, replaces "existing notification behavior is maintained"):
- No notification (no "New Mail Delivered" email, no push, no in-app/real-time notice) is sent when a mail item is assigned to a Closed account.
- Existing assignment notifications stay unchanged for Active accounts.

Facts: developer dashboard handle dev_dashboard (username admin, password 1234). Use Logs > Email (filter Subject "New Mail", date/time window, click Get) and Logs > Queued Events (look for AssignedItemsEvent / AssignedCompletedListener and PushNotificationEvent, "Before/After job processing"). All times UTC.

## A — Closed-account assignments (expected: NO email, NO PushNotificationEvent)
| Ref | Item id (Mail ID / barcode) | Recipient | Owner user (id) | Assigned at (UTC) | Account |
|---|---|---|---|---|---|
| C1–C4 | 6181458–6181461 (100225–100228) | QA12419 Biz Main LLC / IndivMain / EmpMain / ChildMain | qa.psm12097.reg1@softxpertdev.com (801697) | 2026-11-03 22:38:18 – 22:40:16 | 809453 Closed |
| C5–C8 | 6181421–6181424 (858372–858375) | QA12419 Child/Emp/Indiv/Biz SubAdm | testingmore@softxpertdev.com (776684) | 23:43:20 – 23:43:25 | 377 Closed |
| C9–C12 | 6181425–6181428 (858376–858379) | QA12419 Child/Emp/Indiv/Biz SubReg | support@softxpertdev.com (18026) | 23:43:38 – 23:43:44 | 377 Closed |
| C13 | 6181313 (858280) | QA12419 Biz SubReg LLC | support@ (18026) | 23:45:27 | 377 Closed |
Note: owner of 377 is tj@softxpertdev.com (465) — notifications may fall back to the owner, so check emails to tj@ too.

## B — Active-account assignments (expected: the normal "New Mail Delivered" email as before; push as before)
| Ref | Item id (barcode) | Recipient | Owner user | Assigned at (UTC) | Account |
|---|---|---|---|---|---|
| A1 | 6181314 (858281) | QA12419 IndivSubReg | support@ (18026) | 2026-11-03 23:47:17 | 377 Active (reopened ~23:45:40) |
| A2 | 6181303 | (earlier control) | sammydean.2670@softxpertdev.com (2976) | 2026-11-02 16:42:52 | 2670 Active — email was sent 16:42:53 (known) |

## Steps
1. Log in to the developer dashboard.
2. Logs > Email: window 2026-11-03 22:37:00 – 22:45:00, Subject "New Mail" → record every row (to, subject, status, time). Screenshot.
3. Logs > Email: window 23:42:30 – 23:52:00 → record every row. Screenshot. Specifically: is there an email for A1 (item 6181314 / Mail ID 858281) to support@ or tj@? Any email for C5–C13?
4. Logs > Queued Events: find the events around 22:38–22:41 and 23:43–23:48 (filter by event name AssignedItemsEvent and PushNotificationEvent, or by time). For each, record: event, user ids / item ids in the payload, Before/After processing. Screenshot.
5. Verdicts: A (Closed): PASS if no email and no PushNotificationEvent for C1–C13; FAIL listing each item that got an email or push event. B (Active): PASS if A1 got the normal New Mail email (and its usual push event); FAIL otherwise.
