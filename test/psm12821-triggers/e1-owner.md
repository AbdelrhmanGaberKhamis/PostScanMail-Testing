Target: https://appbeta.postscanmail.com/mail/inbox
env: beta
Read test/psm12821-triggers/_rules.md first.
DATA: qa12821.owner@softxpertdev.com — "QA R12821Owner", account 833672 (#169456), user 830997, Anaheim (store 6) mbx 57, sub 484723. Extra email you may use: qa12821.sub1@softxpertdev.com (new sub-user).
Triggers, in order:
1. UserCreatedMail — Mailbox → Settings → Users: add sub-user QA R12821Sub1 / qa12821.sub1@softxpertdev.com (any non-admin role). Email goes to qa12821.sub1@.
2. DeleteUserMail — wait 2 min after 1, then delete that sub-user. Email "… User Account Deleted".
3. NotifyCustomerWithNewRecipientMail — add a new recipient "QA R12821Rcpt" (Settings → Recipients / mailbox names, whatever the app calls it) to the Anaheim mailbox. Email "New Recipient Added".
4. NotifyUserWithReceivedConsentFormMail — USPS Form 1583: complete/submit the 1583 for this account in the Mailbox (owner's own form). If it needs an uploaded notarized form or ID images use C:/Users/Lenovo/Desktop/PostScanMail-Testing/test/psm-12419/envelope-sample.png. If it needs a paid online notary → BLOCKED (do not pay). Email "Thank you for completing Form 1583…" or "We've received a notarized USPS Form 1583…".
