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

> Owner-requested AI summaries. Stateful — run in order, in one session. Use a DIFFERENT scanned item (no summary yet) for each test case that requests a summary; TC-31 may reuse an item summarized earlier in this file.

## PSM-T38380 (TC-04) [Mailbox][Functional] check that user should see the generated AI summary on the item details screen after requesting it

**Precondition:** Account owner abdelrhman@softxpertdev.com is active and has a scanned item without an AI summary in the Inbox.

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
6. Read the AI Summary section and compare it with the scanned PDF content
   - Expected: The summary text describes the document content (sender, purpose, key amounts/dates) and has no error or placeholder text
7. Go back to the Inbox, open another folder, then reopen the same item
   - Expected: The AI summary is still shown on the item details screen (it is saved, not only shown once)

## PSM-T38377 (TC-01) [Mailbox][Functional] check that the system should not send an "AI Summary Ready" push notification when user requests an AI summary on a scanned item

**Precondition:** Account owner abdelrhman@softxpertdev.com (account 600811) is active, has the mobile app registered for push, and has a scanned item without an AI summary in the Inbox. The PSM-12552 build is deployed on beta.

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
7. Open Logs > Queued Events and filter by the account and the time window of the test — Data: Account: 600811 (abdelrhman@softxpertdev.com); time window: from the request until 5 minutes after the summary appeared
   - Expected: No PushNotificationEvent for the AI Summary / "AI Summary Ready" is listed for any user of the account

## PSM-T38378 (TC-02) [Mailbox][Functional] check that the system should not create an in-app notification when an AI summary is ready

**Precondition:** Account owner abdelrhman@softxpertdev.com is active and has a scanned item without an AI summary in the Inbox. Note the current in-app notification count before starting.

1. Open the Mailbox login page — Data: URL: https://appbeta.postscanmail.com/mail/inbox
   - Expected: The Mailbox login page is displayed
2. Enter the email and password and click "Log In" — Data: owner account (beta): abdelrhman@softxpertdev.com
   - Expected: The Inbox is displayed (close the 2FA recommendation and "Share Your Feedback" popups if shown)
3. Open the in-app notifications (bell) list and note the latest entries and the unread count
   - Expected: The current notifications and unread count are recorded
4. Open the precondition scanned item from the Inbox — Data: Item: scanned item without an AI summary (note its barcode)
   - Expected: The item details screen opens and shows the scanned PDF with no AI summary yet
5. Click the "AI Summary" action on the item details screen and confirm the request
   - Expected: The request is accepted with no error message; the item shows the summary as being generated
6. Wait until generation finishes, then refresh the item details screen — Data: Wait: up to 5 minutes
   - Expected: The AI Summary section shows the generated summary text for the item
7. Open the in-app notifications (bell) list again
   - Expected: No new "AI Summary Ready" (or similar) notification is added and the unread count has not increased because of the summary

## PSM-T38379 (TC-03) [Mailbox][Functional] check that the system should not send an "AI summary ready" email when an AI summary is ready

**Precondition:** Account owner abdelrhman@softxpertdev.com is active, all email notifications are enabled in Settings > Notifications, and a scanned item without an AI summary is in the Inbox.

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
7. Open Logs > Email and filter by the account and the same time window — Data: Account: 600811 (abdelrhman@softxpertdev.com)
   - Expected: No "AI summary ready" (or similar AI summary) email is listed for any user of the account
8. Check the owner's mailbox inbox for emails received in the same time window — Data: Inbox: abdelrhman@softxpertdev.com
   - Expected: No email about the AI summary being ready is received

## PSM-T38390 (TC-14) [Mailbox][Functional] check that the system should still record the AI summary fee in current monthly usage

**Precondition:** Account owner abdelrhman@softxpertdev.com is active with a plan that charges for AI summaries (or has used the free allowance) and has a scanned item without an AI summary.

1. Open the Mailbox login page — Data: URL: https://appbeta.postscanmail.com/mail/inbox
   - Expected: The Mailbox login page is displayed
2. Enter the email and password and click "Log In" — Data: owner account (beta): abdelrhman@softxpertdev.com
   - Expected: The Inbox is displayed (close the 2FA recommendation and "Share Your Feedback" popups if shown)
3. Go to Settings > Current Monthly Usage and note the AI summary count and amount
   - Expected: The current AI summary usage is recorded
4. Open the precondition scanned item from the Inbox — Data: Item: scanned item without an AI summary (note its barcode)
   - Expected: The item details screen opens and shows the scanned PDF with no AI summary yet
5. Click the "AI Summary" action on the item details screen and confirm the request
   - Expected: The request is accepted with no error message; the item shows the summary as being generated
6. Wait until generation finishes, then refresh the item details screen — Data: Wait: up to 5 minutes
   - Expected: The AI Summary section shows the generated summary text for the item
7. Go back to Settings > Current Monthly Usage
   - Expected: The AI summary count increased by 1 and the fee follows the plan price, exactly as before the change

## PSM-T38391 (TC-15) [Mailbox][UI] check that user should see the Notifications settings unchanged with no AI Summary option

**Precondition:** Account owner abdelrhman@softxpertdev.com is active.

1. Open the Mailbox login page — Data: URL: https://appbeta.postscanmail.com/mail/inbox
   - Expected: The Mailbox login page is displayed
2. Enter the email and password and click "Log In" — Data: owner account (beta): abdelrhman@softxpertdev.com
   - Expected: The Inbox is displayed (close the 2FA recommendation and "Share Your Feedback" popups if shown)
3. Go to Settings > Notifications
   - Expected: The Notifications settings page loads with no error
4. Review all notification options on the page
   - Expected: The page shows the same options as before the release and has no "AI Summary" notification option
5. Toggle one existing option off and on again and save — Data: Option: any existing email notification
   - Expected: The settings save successfully with a success message

## PSM-T38406 (TC-30) [Mailbox][Authentication] check that the system should send no ready notification and show the summary after user's session expires during generation and user logs in again

**Precondition:** Account owner abdelrhman@softxpertdev.com has a scanned item without an AI summary.

1. Open the Mailbox login page — Data: URL: https://appbeta.postscanmail.com/mail/inbox
   - Expected: The Mailbox login page is displayed
2. Enter the email and password and click "Log In" — Data: owner account (beta): abdelrhman@softxpertdev.com
   - Expected: The Inbox is displayed (close the 2FA recommendation and "Share Your Feedback" popups if shown)
3. Open the precondition scanned item from the Inbox — Data: Item: scanned item without an AI summary (note its barcode)
   - Expected: The item details screen opens and shows the scanned PDF with no AI summary yet
4. Click the "AI Summary" action on the item details screen and confirm the request
   - Expected: The request is accepted with no error message; the item shows the summary as being generated
5. Log out in another tab (or clear the auth_token in localStorage) to end the session while the summary is generating
   - Expected: The session ends
6. Refresh the item details screen
   - Expected: The user is redirected to the login page
7. Log in again and open the same item — Data: owner account (beta): abdelrhman@softxpertdev.com
   - Expected: The item shows the generated AI summary
8. In a new tab, log in to the Developer dashboard — Data: URL: https://ml-api-beta.maillabs.com/developer-dashboard, Developer dashboard account (beta)
   - Expected: The Developer dashboard home page is displayed
9. Open Logs > Queued Events and filter by the account and the time window of the test — Data: Account: 600811 (abdelrhman@softxpertdev.com); time window: from the request until 5 minutes after the summary appeared
   - Expected: No PushNotificationEvent for the AI Summary / "AI Summary Ready" is listed for any user of the account

## PSM-T38407 (TC-31) [Mailbox][Responsiveness] check that user should see the AI summary section on item details correctly at tablet and mobile widths

**Precondition:** Account owner abdelrhman@softxpertdev.com has a scanned item with an AI summary generated after the release.

1. Open the Mailbox login page — Data: URL: https://appbeta.postscanmail.com/mail/inbox
   - Expected: The Mailbox login page is displayed
2. Enter the email and password and click "Log In" — Data: owner account (beta): abdelrhman@softxpertdev.com
   - Expected: The Inbox is displayed (close the 2FA recommendation and "Share Your Feedback" popups if shown)
3. Open the item with the AI summary at desktop width — Data: Viewport: 1440x900
   - Expected: The AI Summary section is fully visible and readable
4. Resize to tablet width and reopen the item — Data: Viewport: 768x1024
   - Expected: The AI Summary section wraps correctly with no overlap, cut-off text or horizontal scroll
5. Resize to mobile width and reopen the item — Data: Viewport: 375x812
   - Expected: The AI Summary section stacks under the item and the full text is readable
