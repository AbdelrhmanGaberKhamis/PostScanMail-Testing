Target: https://appbeta.postscanmail.com
env: beta
Type: PSM-12552 Zephyr execution (story: Stop Sending Push Notifications When an AI Summary Is Ready)

# Run rules for every scenario in this file
- Login handles (from TEST_DATA / environments/beta.json roles): **aiowner** = Mailbox owner abdelrhman@softxpertdev.com (account 600811, user 577211); **owner** = tj@softxpertdev.com (account 377); **subuser** = mollylgreene@softxpertdev.com (account 377); **operatorAdmin** = anaheim-admin@softxpertdev.com (Operator portal https://operatorbeta.postscanmail.com); **devdash** = Developer dashboard https://ml-api-beta.maillabs.com/developer-dashboard. Wherever a step says "owner account (beta): abdelrhman@…" use aiowner. Never print passwords or tokens.
- Developer dashboard is READ-ONLY: only open Logs pages (Queued Events, Email, Automation Triggers). NEVER click/run anything under Commands or any button that changes data.
- Close the "2FA recommendation" and "Share Your Feedback" popups when shown.
- For EVERY scenario record in your report: the exact start and end time (with timezone), the item id(s) and barcode(s) used, and the URL of each screen. The orchestrator uses them for a database cross-check of the push_notification table.
- If a precondition item does not exist (e.g. no scanned item without a summary), find another suitable item of the same account through the UI; if none exists, mark the scenario BLOCKED with the reason. Never create accounts.
- AI summary generation can take up to 5 minutes; poll by refreshing every 30 seconds.

> Re-summarize and failed/refused summaries. Run in order.

## PSM-T38381 (TC-05) [Mailbox][Functional] check that the system should not send any ready notification when user re-summarizes an item

**Precondition:** Account owner abdelrhman@softxpertdev.com is active and has a scanned item that already has an AI summary.

1. Open the Mailbox login page — Data: URL: https://appbeta.postscanmail.com/mail/inbox
   - Expected: The Mailbox login page is displayed
2. Enter the email and password and click "Log In" — Data: owner account (beta): abdelrhman@softxpertdev.com
   - Expected: The Inbox is displayed (close the 2FA recommendation and "Share Your Feedback" popups if shown)
3. Open the scanned item that already has an AI summary — Data: Item: scanned item with an existing summary (note its barcode)
   - Expected: The item details screen shows the existing AI summary
4. Click the "Re-summarize" action and confirm
   - Expected: The request is accepted with no error message
5. Wait until re-generation finishes, then refresh the item details screen — Data: Wait: up to 5 minutes
   - Expected: The AI Summary section shows the regenerated summary in place of the old one
6. Open the in-app notifications (bell) list
   - Expected: No "AI Summary Ready" entry is added
7. In a new tab, log in to the Developer dashboard — Data: URL: https://ml-api-beta.maillabs.com/developer-dashboard, Developer dashboard account (beta)
   - Expected: The Developer dashboard home page is displayed
8. Open Logs > Queued Events and filter by the account and the time window of the test — Data: Account: 600811 (abdelrhman@softxpertdev.com); time window: from the request until 5 minutes after the summary appeared
   - Expected: No PushNotificationEvent for the AI Summary / "AI Summary Ready" is listed for any user of the account
9. Open Logs > Email and filter by the account and the same time window — Data: Account: 600811 (abdelrhman@softxpertdev.com)
   - Expected: No "AI summary ready" (or similar AI summary) email is listed for any user of the account

## PSM-T38387 (TC-11) [Mailbox][Functional] check that the system should not send any notification when AI summary generation fails or is refused

**Precondition:** Account owner abdelrhman@softxpertdev.com has a scanned item whose content cannot be summarized (blank page or very large document).

1. Open the Mailbox login page — Data: URL: https://appbeta.postscanmail.com/mail/inbox
   - Expected: The Mailbox login page is displayed
2. Enter the email and password and click "Log In" — Data: owner account (beta): abdelrhman@softxpertdev.com
   - Expected: The Inbox is displayed (close the 2FA recommendation and "Share Your Feedback" popups if shown)
3. Open the scanned item that cannot be summarized — Data: Item: blank or very large scanned document (note its barcode)
   - Expected: The item details screen opens
4. Click the "AI Summary" action on the item details screen and confirm the request
   - Expected: The request is accepted with no error message; the item shows the summary as being generated
5. Wait and refresh the item details screen — Data: Wait: up to 5 minutes
   - Expected: The item shows no summary, or a clear error/refusal message; no summary text is invented
6. Open the in-app notifications (bell) list
   - Expected: No AI summary notification (ready or failed) is added
7. In a new tab, log in to the Developer dashboard — Data: URL: https://ml-api-beta.maillabs.com/developer-dashboard, Developer dashboard account (beta)
   - Expected: The Developer dashboard home page is displayed
8. Open Logs > Queued Events and filter by the account and the time window of the test — Data: Account: 600811 (abdelrhman@softxpertdev.com); time window: from the request until 5 minutes after the summary appeared
   - Expected: No PushNotificationEvent for the AI Summary / "AI Summary Ready" is listed for any user of the account (neither ready nor failed)
9. Open Logs > Email and filter by the account and the same time window — Data: Account: 600811 (abdelrhman@softxpertdev.com)
   - Expected: No "AI summary ready" (or similar AI summary) email is listed for any user of the account
