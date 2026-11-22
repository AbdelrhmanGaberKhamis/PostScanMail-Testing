Target: https://ml-api-beta.maillabs.com/api/v2
Type: API charters — PSM-12088 server-side enforcement of "Restrict mailbox creation based on active sub-mailboxes" (no browser)
env: beta

> Rule: an account may add a mailbox (POST /accounts/{account_id}/users) only if it has ≥1 ACTIVE SUB-MAILBOX (non-owner user with Active = Yes).
> EXPECTED REJECTION (user, 2026-10-19): HTTP **403** with the message "Sorry, the account is not eligible to add a new mailbox at this time." — 401 or any other code = defect (401 logs mobile users out). Nothing may be created.
> INTENDED (user, 2026-10-19): a newly added sub-user is created INACTIVE (active = 0). That is not a bug.
> Accounts: 377 = tj@ (eligible; Admin sub-user testingmore@ user 776684; regular sub-user support@ user 18026). 600811 = abdelrhman@ (owner only → not eligible). 596879 = guyst.victor@ (suspended, owner only → not eligible).
> Catalogs: integration/psm/psm_<identity>_api.json — identities: owner, notelig, suspended, admin, subuser, invalid, noauth. Tokens live in .env (PSM_TOKEN_*). If a call returns 401 for a real identity, refresh once: `node integration/psm_tokens.js <OWNER|NOTELIG|SUSPENDED|ADMIN|SUBUSER>` (prints no secrets), then retry.
> Runner: `node C:/Users/Lenovo/.claude/plugins/cache/elgazzar-plugins/agentex/0.23.0/skills/api-integration/scripts/run_api.js --entry <catalog>.<request> --param k=v … [--expect-status N] --log "$SESSION_DIR/logs/<charter>-<n>.log"`. Record status + the response body's message/errors and, for created users, user_code_num / active / is_admin / is_main_user.
> WRITES ALLOWED (user): beta is a test server. New emails: qa.psm12088.a<n>@softxpertdev.com, first_name QA, last_name "PSM12088 A<n>". Keep created users (do not delete / edit). Never change existing users. ~1 s between calls (rate limit 250/min).
> Never print tokens or passwords.

## Charter A1: not-eligible owner is rejected by the server (abdelrhman@ → 600811)
1. api: psm-notelig.list-users(account_id=600811) → expect 200; record data.total (expected 1).
2. api: psm-notelig.create-user(account_id=600811, first_name=QA, last_name=PSM12088 A1, email=qa.psm12088.a1@softxpertdev.com) → expect 403 and the not-eligible message.
3. api: psm-notelig.list-users(account_id=600811) → expect total unchanged.

## Charter A2: not-eligible owner — variants of the request
1. api: psm-notelig.create-admin-user(account_id=600811, first_name=QA, last_name=PSM12088 A2, email=qa.psm12088.a2@softxpertdev.com) → expect 403 + message.
2. api: psm-notelig.create-user-mass-assign(account_id=600811, first_name=QA, last_name=PSM12088 A2b, email=qa.psm12088.a2b@softxpertdev.com) → expect 403 + message.
3. api: psm-notelig.create-user-empty(account_id=600811) → record whether eligibility (403) or validation (422) answers first; nothing created either way (observation if 422).
4. api: psm-notelig.list-users(account_id=600811) → expect total still unchanged.

## Charter A3: suspended not-eligible owner (guyst.victor@ → 596879)
1. api: psm-suspended.create-user(account_id=596879, first_name=QA, last_name=PSM12088 A3, email=qa.psm12088.a3@softxpertdev.com) → expect 403 (record whether the message is the not-eligible one or a suspension one).
2. api: psm-suspended.list-users(account_id=596879) → nothing created.

## Charter A4: eligible owner can create through the API (tj@ → 377)
1. api: psm-owner.create-user(account_id=377, first_name=QA, last_name=PSM12088 A4, email=qa.psm12088.a4@softxpertdev.com) → expect 200/201; created user has active = 0 (intended), is_admin = 0, is_main_user = 0.

## Charter A5: mass assignment on the eligible account
1. api: psm-owner.create-user-mass-assign(account_id=377, first_name=QA, last_name=PSM12088 A5, email=qa.psm12088.a5@softxpertdev.com) → expected: created with active = 0 and is_main_user = 0 (extra fields ignored). active = 1 or is_main_user = 1 = defect (bypasses activation / ownership).

## Charter A6: Admin sub-user of the eligible account (testingmore@ → 377)
1. api: psm-admin.create-user(account_id=377, first_name=QA, last_name=PSM12088 A6, email=qa.psm12088.a6@softxpertdev.com) → expect 200/201, active = 0.

## Charter A7: regular (non-admin) sub-user cannot create (support@ → 377)
1. api: psm-subuser.create-user(account_id=377, first_name=QA, last_name=PSM12088 A7, email=qa.psm12088.a7@softxpertdev.com) → expect 403 (non-admin); a 2xx = defect.

## Charter A8: cross-account (IDOR) creation
1. api: psm-notelig.create-user(account_id=377, first_name=QA, last_name=PSM12088 A8, email=qa.psm12088.a8@softxpertdev.com) → a not-eligible owner targeting ANOTHER (eligible) account must be refused (403/404). 2xx = Critical defect.
2. api: psm-owner.create-user(account_id=600811, first_name=QA, last_name=PSM12088 A8b, email=qa.psm12088.a8b@softxpertdev.com) → refused (403/404).
3. api: psm-admin.create-user(account_id=600811, first_name=QA, last_name=PSM12088 A8c, email=qa.psm12088.a8c@softxpertdev.com) → refused (403/404).
4. api: psm-notelig.list-users(account_id=600811) → total still unchanged; api: psm-owner.list-users(account_id=377) → no A8 user present.

## Charter A9: cross-account reads
1. api: psm-notelig.list-users(account_id=377) → refused (403/404); 200 with 377's users = defect (data leak).
2. api: psm-notelig.get-account(account_id=377) → refused (403/404).

## Charter A10: authentication
1. api: psm-noauth.create-user(account_id=600811, first_name=QA, last_name=PSM12088 A10, email=qa.psm12088.a10@softxpertdev.com) → expect 401.
2. api: psm-invalid.create-user(account_id=377, first_name=QA, last_name=PSM12088 A10b, email=qa.psm12088.a10b@softxpertdev.com) → expect 401.
3. api: psm-noauth.list-users(account_id=377) → expect 401.

## Charter A11: validation on the eligible account
1. api: psm-owner.create-user(account_id=377, first_name=QA, last_name=PSM12088 Dup, email=support@softxpertdev.com) → expect 422 (email already used); no duplicate.
2. api: psm-owner.create-user(account_id=377, first_name=QA, last_name=PSM12088 Bad, email=not-an-email) → expect 422.
3. api: psm-owner.create-user-empty(account_id=377) → expect 422 listing required fields.
4. api: psm-owner.create-user(account_id=377, first_name=<b>QA</b>, last_name=PSM12088 A11, email=qa.psm12088.a11@softxpertdev.com) → record whether HTML is rejected (422) or stored; if stored, record the stored value exactly (it will be checked for escaping in the UI by the other executor only if reported).

## Charter A12: double submit / race on the eligible account
1. Run the SAME call twice in parallel (two runner processes started together, separate --log files): psm-owner.create-user(account_id=377, first_name=QA, last_name=PSM12088 A12, email=qa.psm12088.a12@softxpertdev.com). Expected: exactly one 2xx, the other 422 (duplicate). Two 2xx = defect.
2. api: psm-owner.list-users(account_id=377) and look for qa.psm12088.a12@ — record how many (note: the default list may show active users only; record what it shows).
