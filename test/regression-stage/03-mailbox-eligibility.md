Target: https://appstage.postscanmail.com/login
Type: Focused regression on STAGE — PSM-12088 Restrict mailbox creation based on active sub-mailboxes (UI + API)
env: stage

> Detailed beta charters: test/psm-12088/01-mailbox-eligibility.md, 02-remote-login.md, 03-api-eligibility.md, 04-admin-and-remote-api.md.
> RULES (user): eligible only with ≥1 ACTIVE non-owner mailbox; not eligible → Add Mailbox unavailable + "Sorry, the account is not eligible to add a new mailbox at this time."; API rejection = 403 (generic "Unauthorized access" message accepted); new sub-users are created INACTIVE (intended); Operators have no Manage Mailboxes in remote sessions (by design) and must not be able to add mailboxes at all; Managers can.
> Beta findings to RE-VERIFY: D33 not-eligible Add Mailbox disabled by CSS only (no disabled/aria-disabled); D34 (PSM-12504) Operator remote-login token can create a mailbox through the API (POST /accounts/{id}/users → 200).
> Stage: Mailbox https://appstage.postscanmail.com, Operator https://operatorstage.postscanmail.com, Manager https://managerstage.postscanmail.com, API https://ml-api-stage.maillabs.com/api/v2. Catalogs: integration/psm-stage (psm-stg-notelig = abdelrhman@, psm-stg-owner / admin / subuser once prepared, psm-stg-noauth, psm-stg-invalid, psm-stg-mgrremote, psm-stg-opremote). Tokens: `PSM_ENV=stage node integration/psm_tokens.js <KEY>` (stores PSM_STA_TOKEN_<KEY>; never print). Remote tokens: capture localStorage auth_token via `playwright-cli state-save`, write to .env as PSM_STA_TOKEN_MGRREMOTE / PSM_STA_TOKEN_OPREMOTE (print only length), delete the state file.
> ACCOUNTS: abdelrhman@ (stage account 605627). The eligible owner / Admin / regular sub-user come from environments/stage.json — wait until their notes say "verified on stage" (re-read the file every few minutes, up to 15 min); if still missing, run only the abdelrhman@ checks and mark the rest NOT RUN. Writes allowed: test mailboxes qa.psm12088.p<n>@softxpertdev.com (kept inactive).

## E1: abdelrhman@ eligibility (UI)
1. Manage Mailboxes: record whether abdelrhman@ has an active sub-mailbox on stage. If not eligible: greyed button, tooltip text exact, click/Enter/Space do nothing, disabled attribute / aria-disabled (D33). If eligible: add qa.psm12088.p1@ → created Active = No.
## E2: API
1. As abdelrhman@: create-user on own account → 403 if not eligible / 200 if eligible. Cross-account create on the prepared owner's account → 403. No token → 401.
## E3: Eligible owner + Admin + sub-user (prepared accounts)
1. Owner: Add Mailbox enabled, create p2 → 200, inactive. Admin sub-user: can add (p3). Regular sub-user: API create → 403.
## E4: Remote sessions
1. Manager → Remote Login into abdelrhman@: Add Mailbox blocked + tooltip; API create with the Manager remote token → 403 if not eligible.
2. Operator → Remote Login into the eligible owner (or abdelrhman@ if none): no Manage Mailboxes; API create-user with the Operator remote token on an ELIGIBLE account → expected 403 (D34 / PSM-12504 — record Fixed / Still present).

> LESSONS FROM PRESTAGE (2026-10-21/22): account ids differ per server — read them from the app/API, never assume beta ids. Operator anaheim-admin@softxpertdev.com ALREADY works on stage (operator auth 200). abdelrhman@ on stage = account 605699, user 583189. Missing accounts are prepared by the setup session; re-read environments/stage.json for "verified on stage" before using them. If something blocks you, record QUESTION/BLOCKED and continue (regression rule).
