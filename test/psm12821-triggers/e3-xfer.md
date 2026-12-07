Target: https://managerbeta.postscanmail.com/
env: beta
Read test/psm12821-triggers/_rules.md first.
DATA: qa12821.xfer@softxpertdev.com — "QA R12821Xfer", account 833674 (#962650), user 830999, Anaheim (store 6) mbx 59, sub 484726. Extra email you may use: qa12821.xfer2@softxpertdev.com (new owner).
1. AccountTransferredMail — transfer account ownership of 833674 to a new owner qa12821.xfer2@softxpertdev.com ("QA R12821Xfer2"). Find the transfer function (Manager account page, Operator customer profile, or Mailbox Settings → Users "make owner/transfer ownership" — if transfer needs an existing user, first add qa12821.xfer2@ as a sub-user, then transfer). Email "Welcome to …" containing "transferred your account".
2. NotifyUserWithCompleteRegisterationMail — only if your path above creates a user that must complete registration and the app offers "resend complete registration"/"invite" for it: trigger it once. Otherwise mark N/A.
