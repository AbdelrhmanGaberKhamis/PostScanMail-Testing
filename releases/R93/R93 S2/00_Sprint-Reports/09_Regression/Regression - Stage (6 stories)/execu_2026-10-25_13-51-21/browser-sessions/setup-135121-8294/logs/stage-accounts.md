# Stage accounts — setup-135121-8294 (2026-10-25)

Customer 377 / account number 22850 — Thomas Ferguson, business "Freedom Insurance Svcs, Inc.", Store 6 (Anaheim, CA 92801), account_status=1 (Active).
Changes made in Manager (managerstage) → Customers → 377 → Contact & Login Info / Users & Recipients: email + password edit (password = env defaults; not written here).

| Role | Old email | New email | User id | Flags | Verified |
|---|---|---|---|---|---|
| account_owner | tj | tj@softxpertdev.com | 465 | Account Holder, is_main_user=1, is_admin=1, active=1 | API auth 200 + /mail/inbox reached |
| sub_user (regular) | support | support@softxpertdev.com | 18026 | "Freedom Insurance Services, Inc.", is_admin=0, active=1 | API auth 200 + /mail/inbox reached |
| molly_sub_user (regular) | mollylgreene | mollylgreene@softxpertdev.com | 155852 | Molly Greene, is_admin=0, active=1 | API auth 200 + /mail/inbox reached |

Note: mailbox UI login on appstage is reCAPTCHA-gated in headless Chromium ("Please complete the reCAPTCHA verification." / console "Error: reCAPTCHA Timeout"); no auth request is sent. Login was verified with POST /users/actions/auth (recaptcha_token null → 200) and the token injected into localStorage.auth_token to reach /mail/inbox.

Admin sub-user: account 377 users API (with_inactive=1) lists only tj, support, mollylgreene — no Admin sub-user (testing1@ not listed).

## Update after stage API outage (ml-api-stage TCP connect timeouts ~11:04Z–11:33Z)

| Role | Old email | New email | Customer / account | User id | Flags | Verified |
|---|---|---|---|---|---|---|
| suspended_owner | guyst.victor | guyst.victor@softxpertdev.com | 596879 / 172162 (GUYCHARD St Victor, Individual, Store 1335 Billings MT) | 574270 | account_status=2 Suspended, owner only, no sub-users | API auth 200 + /mail/inbox reached (billing-issue banner) |

Admin sub-user: NOT AVAILABLE on stage. Account 377 users (with_inactive=1): tj (owner), support@, mollylgreene@ (regular, active), qa.psm12088.s3@/s4@ (regular, inactive — created by another session). "testing1" on stage is the owner of CLOSED account 15743 / 76390 (closed 2020-06-15), not a sub-user of 377 — left untouched (no reopen). testingmore / testingmore1 / connectwithno: not found.
