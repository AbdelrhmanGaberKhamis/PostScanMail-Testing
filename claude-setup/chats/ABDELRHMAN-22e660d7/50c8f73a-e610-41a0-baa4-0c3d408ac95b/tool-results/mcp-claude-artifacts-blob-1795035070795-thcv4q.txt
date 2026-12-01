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

> Sub-user, inactive recipient, operator remote login, Zapier trigger. TC-12/TC-13 use account 377: sub-user = handle subuser, owner = handle owner. If a precondition does not exist (e.g. no inactive recipient user on 377, no active Zap), mark that test case BLOCKED with the exact missing precondition — never create accounts or users.

## PSM-T38388 (TC-12) [Mailbox][Functional] check that the system should not send an AI summary push to the owner or other users when a sub-user requests the summary

**Precondition:** Account 377 (owner tj@softxpertdev.com) is active; sub-user mollylgreene@softxpertdev.com is active and has a scanned item without an AI summary.

1. Open the Mailbox login page — Data: URL: https://appbeta.postscanmail.com/mail/inbox
   - Expected: The Mailbox login page is displayed
2. Enter the email and password and click "Log In" — Data: email: mollylgreene@softxpertdev.com
   - Expected: The Inbox is displayed (close the 2FA recommendation and "Share Your Feedback" popups if shown)
3. Open the precondition scanned item from the Inbox — Data: Item: scanned item without an AI summary (note its barcode)
   - Expected: The item details screen opens and shows the scanned PDF with no AI summary yet
4. Click the "AI Summary" action on the item details screen and confirm the request
   - Expected: The request is accepted with no error message; the item shows the summary as being generated
5. Wait until generation finishes, then refresh the item details screen — Data: Wait: up to 5 minutes
   - Expected: The AI Summary section shows the generated summary text for the item
6. In a new tab, log in to the Developer dashboard — Data: URL: https://ml-api-beta.maillabs.com/developer-dashboard, Developer dashboard account (beta)
   - Expected: The Developer dashboard home page is displayed
7. Open Logs > Queued Events and filter by the account and the time window of the test — Data: Account: 377 (owner tj@softxpertdev.com and all sub-users); time window: from the request until 5 minutes after the summary appeared
   - Expected: No PushNotificationEvent for the AI Summary / "AI Summary Ready" is listed for any user of the account
8. Open Logs > Email and filter by the account and the same time window — Data: Account: 377
   - Expected: No "AI summary ready" (or similar AI summary) email is listed for any user of the account

## PSM-T38389 (TC-13) [Mailbox][Functional] check that the system should not send an AI summary push to the owner when the recipient's user is inactive

**Precondition:** Account 377 (owner tj@softxpertdev.com) has a recipient whose user is inactive, with a scanned item without an AI summary; "Generate AI summaries after scanning" is enabled (or the owner requests the summary).

1. Open the Mailbox login page — Data: URL: https://appbeta.postscanmail.com/mail/inbox
   - Expected: The Mailbox login page is displayed
2. Enter the email and password and click "Log In" — Data: email: tj@softxpertdev.com
   - Expected: The Inbox is displayed (close the 2FA recommendation and "Share Your Feedback" popups if shown)
3. Open the inactive recipient's scanned item from the Inbox — Data: Item: scanned item of the inactive user's recipient
   - Expected: The item details screen opens
4. Click the "AI Summary" action on the item details screen and confirm the request
   - Expected: The request is accepted with no error message; the item shows the summary as being generated
5. Wait until generation finishes, then refresh the item details screen — Data: Wait: up to 5 minutes
   - Expected: The AI Summary section shows the generated summary text for the item
6. In a new tab, log in to the Developer dashboard — Data: URL: https://ml-api-beta.maillabs.com/developer-dashboard, Developer dashboard account (beta)
   - Expected: The Developer dashboard home page is displayed
7. Open Logs > Queued Events and filter by the account and the time window of the test — Data: Account: 377; time window: from the request until 5 minutes after the summary appeared
   - Expected: No PushNotificationEvent for the AI Summary / "AI Summary Ready" is listed for any user of the account (no fallback push to the owner tj@softxpertdev.com)
8. Open Logs > Email and filter by the account and the same time window — Data: Account: 377
   - Expected: No "AI summary ready" (or similar AI summary) email is listed for any user of the account

## PSM-T38393 (TC-17) [Mailbox][Functional] check that the system should not send an AI summary push when an operator requests a summary in a remote-login session

**Precondition:** Operator anaheim-admin@softxpertdev.com can remote-login to the account of abdelrhman@softxpertdev.com, which has a scanned item without an AI summary. Valid only if remote sessions allow AI summary requests.

1. Log in to the Operator portal — Data: URL: https://operatorbeta.postscanmail.com/, email: anaheim-admin@softxpertdev.com
   - Expected: The Operator dashboard is displayed
2. Go to Customers, search for the customer and click the "Remote Login" icon — Data: Customer: abdelrhman@softxpertdev.com
   - Expected: The customer Mailbox opens in a new tab in a remote session
3. Open the precondition scanned item from the Inbox — Data: Item: scanned item without an AI summary (note its barcode)
   - Expected: The item details screen opens and shows the scanned PDF with no AI summary yet
4. Click the "AI Summary" action on the item details screen and confirm the request
   - Expected: The request is accepted with no error message; the item shows the summary as being generated
5. Wait until generation finishes, then refresh the item details screen — Data: Wait: up to 5 minutes
   - Expected: The AI Summary section shows the generated summary text for the item
6. In a new tab, log in to the Developer dashboard — Data: URL: https://ml-api-beta.maillabs.com/developer-dashboard, Developer dashboard account (beta)
   - Expected: The Developer dashboard home page is displayed
7. Open Logs > Queued Events and filter by the account and the time window of the test — Data: Account: 600811 (abdelrhman@softxpertdev.com); time window: from the request until 5 minutes after the summary appeared
   - Expected: No PushNotificationEvent for the AI Summary / "AI Summary Ready" is listed for any user of the account
8. Open Logs > Email and filter by the account and the same time window — Data: Account: 600811 (abdelrhman@softxpertdev.com)
   - Expected: No "AI summary ready" (or similar AI summary) email is listed for any user of the account

## PSM-T38392 (TC-16) [Mailbox][Functional] check that the system should still fire the Zapier "AI Summary Completed" trigger with the same payload

**Precondition:** Account owner abdelrhman@softxpertdev.com (account 600811, user 577211) is connected to Zapier with an active Zap that uses the "AI Summary Completed" trigger, and has a scanned item without an AI summary.

1. Open the Mailbox login page — Data: URL: https://appbeta.postscanmail.com/mail/inbox
   - Expected: The Mailbox login page is displayed
2. Enter the email and password and click "Log In" — Data: owner account (beta): abdelrhman@softxpertdev.com
   - Expected: The Inbox is displayed (close the 2FA recommendation and "Share Your Feedback" popups if shown)
3. Open the precondition scanned item from the Inbox — Data: Item: scanned item without an AI summary (note its barcode)
   - Expected: The item details screen opens and shows the scanned PDF with no AI summary yet
4. Click the "AI Summary" action on the item details screen and confirm the request
   - Expected: The request is accepted with no error message; the item shows the summary as being generated
5. Wait until generation finishes, then refresh the item details screen — Data: Wait: up to 5 minutes
   - Expected: The AI Summary section shows the generated summary text for the item
6. In a new tab, log in to the Developer dashboard — Data: URL: https://ml-api-beta.maillabs.com/developer-dashboard, Developer dashboard account (beta)
   - Expected: The Developer dashboard home page is displayed
7. Open Logs > Automation Triggers and find the AI Summary Completed event for the item — Data: URL: https://ml-api-beta.maillabs.com/developer-dashboard/logs/automation-triggers; item barcode
   - Expected: One AI Summary Completed trigger event is listed for the item and delivered successfully
8. Click "details" on the trigger event
   - Expected: The payload has the barcode, mail details, AI summary text and summary completion date/time (same fields as PSM-12169)
9. Open Logs > Queued Events and filter by the account and the time window of the test — Data: Account: 600811 (abdelrhman@softxpertdev.com); time window: from the request until 5 minutes after the summary appeared
   - Expected: No PushNotificationEvent for the AI Summary / "AI Summary Ready" is listed for any user of the account
