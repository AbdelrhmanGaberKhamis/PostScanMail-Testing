# Q1 — PSM-12552 TC-10 (PSM-T38386): no push / email when Discard or Shred completes (Beta)

**Status in the regression:** QUESTION (not filed as a bug). The tester is investigating before deciding.
**Test case:** [Mailbox][Functional] check that the system should still send push notifications for other completed requests (ship, discard, shred). Covers AC-03 ("other push types must still be sent").

## What was observed (R94 S2+S3 regression, session r13, 2026-12-02 14:40–14:46 UTC)
| Item (barcode / id) | Request | Result | Push | Email |
|---|---|---|---|---|
| 860671 / 6190086 | Discard | Completed. Item trashed 2026-12-02 14:40:05 UTC, last status 12 | none | none |
| 860672 | Shred | Completed by the operator | none | none |
| 860673 / 6190088 | Forward (Ship) | "Queued for Shipping". Not completed, because completing it buys a paid label | not checked | not checked |

- Account: abdelrhman@softxpertdev.com (account 600811, user 577211, Anaheim mailbox 32924). Operator: anaheim-admin@softxpertdev.com.
- No `push_notification` row exists for user 577211 in 2026-12-02 14:30–16:30 UTC. Developer dashboard → Logs → Queued Events showed no PushNotificationEvent for the two completions (screenshot r10-queued-events.png, kept on the other PC).

## Why this looks like existing behaviour, not a regression from PSM-12552
Read-only DB, `push_notification` grouped by `extra_data.type`, all rows since the oldest row (2026-05-02):

| type | title | rows | first seen |
|---|---|---|---|
| 1 | New Mail Delivered | 134,851 | 2026-05-02 |
| 2 | Scan Complete | 56,610 | 2026-05-02 |
| 4 | Forward Complete | 6,758 | 2026-05-02 |
| 5 | Pickup Complete | 9,211 | 2026-05-02 |
| 6 | Transfer Complete | 256 | 2026-05-04 |
| 7 | Rescan Complete | 475 | 2026-05-02 |
| 17 | Account Suspension | 3,483 | 2026-05-02 |
| 18 | AI Summary Ready | 361 | 2026-08-11 |

No Discard, Shred or Recycle push type has **ever** been created on Beta (type 3 is missing). PSM-12552 only removed the AI Summary Ready push, so this behaviour predates the story. TC-10's expected result ("discard, shred … listed as before the change") assumed a push that never existed.

## Reproduce steps (to investigate)
1. Open https://appbeta.postscanmail.com/mail/inbox and log in as **abdelrhman@softxpertdev.com**. Close the 2FA recommendation (Cancel) and "Share Your Feedback" (X) popups.
2. In the Inbox, pick two unrequested items and note their barcodes and the UTC time.
3. Select item A → **Discard** → confirm. Select item B → **Shred** → confirm. Both show as pending requests.
4. In a new tab, open https://operatorbeta.postscanmail.com/ and log in as **anaheim-admin@softxpertdev.com**.
5. Go to **Requests**, find the Discard request for item A and complete it, then do the same for the Shred request for item B.
6. Back in the Mailbox tab, refresh. Both items have left the Inbox, and no in-app or mobile push and no email arrives.
7. Open https://ml-api-beta.maillabs.com/developer-dashboard (read-only) → **Logs → Queued Events**, filter account **600811** and the completion time. There is no PushNotificationEvent for the two completions; a Scan done the same way does produce one.
8. **Logs → Email**, same window: there is no Discard or Shred completion email.
9. Optional DB check (read-only): `SELECT JSON_EXTRACT(extra_data,'$.type') t, title, COUNT(*) FROM push_notification GROUP BY t, title;` returns no Discard or Shred type.
10. Baseline comparison (same steps on prestage: https://app-prestage.postscanmail.com, https://operator-prestage.postscanmail.com and https://ml-api-prestage.maillabs.com/developer-dashboard, with the same account): if prestage also sends nothing, it is existing behaviour (per the prestage-baseline rule).

## Points to settle with the PO / dev (Nader)
- Is a Discard or Shred completion supposed to notify the customer at all (push and/or email)? The account's `email_notifications` flags are `11110101101111`; check which bit is Discard/Shred.
- If not: update TC-10 to check only the push types that exist (Forward/Pickup/Transfer/Rescan/Scan) and mark it Pass.
- Ship/Forward completion was not tested on Beta because it buys a paid label. Forward Complete pushes do exist (last on 2026-11-09).
