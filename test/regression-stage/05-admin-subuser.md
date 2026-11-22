Target: https://managerstage.postscanmail.com/dashboard/customers
Type: Stage regression add-on — create an Admin sub-user under tj@ (none exists on stage) and run the Admin checks of PSM-12088 E3b and PSM-12352/12484 R3.3
env: stage

> USER RULE: when an account is needed, create it (or reuse old ones); password 12345678, email @softxpertdev.com. Writes allowed on stage.
> Accounts: owner tj@softxpertdev.com (API account 377, user 465; Manager customer 22850). environments/stage.json (never print passwords). Mailbox UI login is blocked by reCAPTCHA in headless → log in via API token + localStorage auth_token injection (`PSM_ENV=stage node integration/psm_tokens.js OWNER`). Keep ≥2 s between API calls.

## S1: Create the Admin sub-user
1. As owner tj@ (token injection) → SETTINGS → Account Settings → Manage Mailboxes → Add Mailbox: First "QA", Last "Stage Admin", email qa.stage.admin@softxpertdev.com, Administrator = YES, Time Zone UTC → submit. (Or API psm-stg-owner.create-admin-user(account_id=377, first_name=QA, last_name=Stage Admin, email=qa.stage.admin@softxpertdev.com).) It is created Active = No (intended).
2. Manager (https://managerstage.postscanmail.com/, helmy) → Customers → 22850 → its users → QA Stage Admin → set password 12345678 (as the setup session did for support@). If an activation step appears at first login (/activate-user, accept Terms → Submit), complete it.
3. Verify: API login (add it to environments/stage.json users.admin_user = qa.stage.admin@softxpertdev.com, note "verified on stage", keep the password field) → `PSM_ENV=stage node integration/psm_tokens.js ADMIN` → is_admin=1, active=1.

## S2: PSM-12088 E3b — Admin can add a mailbox
1. As the Admin (token injection): Manage Mailboxes reachable, Add Mailbox enabled; add qa.psm12088.s7@softxpertdev.com via UI → success, Active = No.
2. API psm-stg-admin.create-user(account_id=377, …, email=qa.psm12088.s8@softxpertdev.com) → 200, active 0.

## S3: PSM-12352/12484 R3.3 — Admin sees Integrations
1. As the Admin: SETTINGS → Integrations shows Developer API + Zapier; both open their screens.
