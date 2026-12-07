Target: https://managerbeta.postscanmail.com/
env: beta
Read test/psm12821-triggers/_rules.md first.
DATA: qa12821.xfer@softxpertdev.com — "QA R12821Xfer", account 833674 (#962650), user 830999, Anaheim (store 6) mbx 59, sub 484726. New owner email you may use: qa12821.xfer2@softxpertdev.com ("QA R12821Xfer2", password 12345678).
Tester's path (2026-12-03): Manager → Customers → open this customer → Support tab → transfer the account or the subscription.
1. AccountTransferredMail — on the Support tab use the account-transfer action to transfer account 833674 to qa12821.xfer2@softxpertdev.com (if it asks for an existing user/account, create qa12821.xfer2@ first in the way the form offers). Record the UTC time, request + status.
2. If the Support tab also offers a subscription transfer, do NOT run it unless the account transfer is impossible; then transfer sub 484726 instead and say so.
Expected email: subject "Welcome to …", body contains "transferred your account" (orchestrator reads the inbox).
