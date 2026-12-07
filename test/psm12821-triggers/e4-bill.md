Target: https://managerbeta.postscanmail.com/
env: beta
Read test/psm12821-triggers/_rules.md first.
DATA: qa12821.bill@softxpertdev.com — "QA R12821Bill", account 833675 (#142162), user 831000, Anaheim (store 6) mbx 60, sub 484727.
1. ForceResetPasswordMail — Manager (or Operator) → this account's user → Force reset password / "Reset password" action that emails the user ("… - Reset Password"). Afterwards set the password back to 12345678 through Manager (`node -e` with tools/psm_mgr_api.js: PUT /users/831000 {new_password:'12345678',confirm_password:'12345678'}) so the account stays usable.
2. BillingStatementSummarizedEmail ("Receipt for your PostScan Mail subscription") — find a no-real-money way on beta: Manager account billing (Recurly sandbox) e.g. "charge"/"renew now"/"generate invoice"/"send receipt" on THIS account only. Recurly sandbox test card 4111 1111 1111 1111 is allowed ONLY for this account (sandbox, not real money). If it requires anything else → BLOCKED with what you found.
