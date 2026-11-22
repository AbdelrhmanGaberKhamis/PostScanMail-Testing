Target: https://managerstage.postscanmail.com/
env: stage
Facts: Manager https://managerstage.postscanmail.com/ (helmy/1234). Mailbox https://appstage.postscanmail.com/. Operator https://operatorstage.postscanmail.com/ (anaheim-admin@softxpertdev.com / 12345678, login form at site ROOT). API https://ml-api-stage.maillabs.com/api/v2. Writes allowed on stage, but NEVER use Manager 'Delete account info'.
Type: R94 S1 regression (stage) — PSM-12419 TC-42 retry (items visible after reopen)
Cases JSON: releases/R94 S1/PSM-12419 - Operator - Assign Mail Items to Closed Accounts/02_Test-Cases/PSM-12419_cases.json
Context: earlier attempt on Closed mailbox 26098 (Patrick Powell) — Reopen Account in Manager failed with 422 because the owner email has no domain. Items already assigned to 26098 while Closed: item 6349357 (Mail ID 5290291) and 6349359 (Mail ID 5290531).
USER RULE: when reopen fails, edit the owner email by appending the domain "@softxpertdev.com" (keep the existing local part, e.g. "patrick" -> "patrick@softxpertdev.com"; if that email is already taken, use "<localpart>.26098@softxpertdev.com").
Steps:
1. Manager > Customers > open the customer whose mailbox is 26098. Record the current owner email.
2. Edit the owner email to <localpart>@softxpertdev.com and save. If the email field is disabled on the Closed account, try in this order: (a) the Users tab / edit user dialog of the owner; (b) the edit/save request the Manager page normally sends (watch the network on an Active customer's edit to learn the endpoint) sent from the logged-in Manager browser with the same token; record exactly what worked or what blocked it.
3. Retry Reopen Account. It must succeed (record the status/toast).
4. Set the owner password 12345678 in Manager. Log in to the Mailbox with the new email; check items 5290291 and 5290531 are in the same Inbox folder (TC-42 expected results from the JSON).
5. Close the account again in Manager (Close only — never Delete account info). Confirm 26098 shows Closed.
Result: TC-42 PASS/FAIL/BLOCKED + evidence + screenshots; data changes: old email, new email, password set, reopen/close timestamps.
