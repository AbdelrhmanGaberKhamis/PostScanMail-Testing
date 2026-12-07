Target: https://managerbeta.postscanmail.com/
env: beta
Read test/psm12821-triggers/_rules.md first.
DATA: qa12821.bill@softxpertdev.com — "QA R12821Bill", account 833675 (#142162), user 831000, Anaheim (store 6) mbx 60, sub 484727. Currently on a $0 free trial.
Tester's decision (2026-12-03): try a paid plan.
1. BillingStatementSummarizedEmail ("Receipt for your PostScan Mail subscription") — move THIS account from the free trial to a paid plan (Mailbox Settings → Plan/Billing, or Manager customer → plan/billing) using the Recurly sandbox test card 4111 1111 1111 1111, any future expiry, CVV 123, only for this account. If a charge/invoice is created, also use any "send receipt"/"email receipt" action. Record UTC time, request + status, the invoice/charge shown.
2. ForceResetPasswordMail ("… - Reset Password") — look again for a force/admin reset-password action for user 831000: Manager → Customers → this customer → Support tab and the user's page; Operator customer profile. Trigger it if found; then set the password back to 12345678 (tools/psm_mgr_api.js PUT /users/831000 {new_password:'12345678',confirm_password:'12345678'}). If no such action exists anywhere → BLOCKED with the screens checked.
