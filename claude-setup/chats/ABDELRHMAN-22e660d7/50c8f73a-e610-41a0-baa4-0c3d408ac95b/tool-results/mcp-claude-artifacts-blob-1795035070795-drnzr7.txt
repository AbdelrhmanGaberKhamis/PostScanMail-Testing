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

> Other push types must still be sent. Run in order. Operator: handle operatorAdmin. For TC-10 use only test items of this account; if Forward/Ship would charge a real card or needs a paid label purchase, STOP that part and mark it BLOCKED with the reason (never complete a payment).

## PSM-T38385 (TC-09) [Mailbox][Functional] check that the system should still send the "New Mail Delivered" push notification and email

**Precondition:** Account owner abdelrhman@softxpertdev.com (account 600811) is active with the New Mail email notification enabled. Operator anaheim-admin@softxpertdev.com can assign mail to the account.

1. Log in to the Operator portal — Data: URL: https://operatorbeta.postscanmail.com/, email: anaheim-admin@softxpertdev.com
   - Expected: The Operator dashboard is displayed
2. Upload and assign a new mail item to the account — Data: Customer: abdelrhman@softxpertdev.com (account 600811)
   - Expected: The item is assigned successfully
3. Open the Mailbox login page — Data: URL: https://appbeta.postscanmail.com/mail/inbox
   - Expected: The Mailbox login page is displayed
4. Enter the email and password and click "Log In" — Data: owner account (beta): abdelrhman@softxpertdev.com
   - Expected: The Inbox is displayed (close the 2FA recommendation and "Share Your Feedback" popups if shown)
5. Open the Inbox
   - Expected: The new item appears in the Inbox
6. In a new tab, log in to the Developer dashboard — Data: URL: https://ml-api-beta.maillabs.com/developer-dashboard, Developer dashboard account (beta)
   - Expected: The Developer dashboard home page is displayed
7. Open Logs > Queued Events for the account and the assignment time — Data: Account: 600811
   - Expected: A PushNotificationEvent for the new mail item is listed
8. Open Logs > Email for the same time window — Data: Account: 600811
   - Expected: The "New Mail Delivered" email is listed with status Success

## PSM-T38386 (TC-10) [Mailbox][Functional] check that the system should still send push notifications for other completed requests (ship, discard, shred)

**Precondition:** Account owner abdelrhman@softxpertdev.com has 3 items in the Inbox and a saved shipping destination. Operator anaheim-admin@softxpertdev.com can complete the requests.

1. Open the Mailbox login page — Data: URL: https://appbeta.postscanmail.com/mail/inbox
   - Expected: The Mailbox login page is displayed
2. Enter the email and password and click "Log In" — Data: owner account (beta): abdelrhman@softxpertdev.com
   - Expected: The Inbox is displayed (close the 2FA recommendation and "Share Your Feedback" popups if shown)
3. Request Discard on item 1, Shred on item 2 and Forward/Ship on item 3 — Data: Items: 3 items (note the barcodes); destination: saved address
   - Expected: The 3 requests are created and shown as pending
4. As the operator, complete the 3 requests in the Operator portal — Data: Operator: anaheim-admin@softxpertdev.com
   - Expected: The 3 requests are completed
5. In a new tab, log in to the Developer dashboard — Data: URL: https://ml-api-beta.maillabs.com/developer-dashboard, Developer dashboard account (beta)
   - Expected: The Developer dashboard home page is displayed
6. Open Logs > Queued Events for the account and the completion time — Data: Account: 600811
   - Expected: The push notification events for the discard, shred and shipment completions are listed as before the change
7. Open Logs > Email for the same time window — Data: Account: 600811
   - Expected: The completion emails for the 3 requests are listed (per the account notification settings)
