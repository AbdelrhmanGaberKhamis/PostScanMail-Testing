Target: https://appbeta.postscanmail.com/login
Type: Exploratory charters (browser + API) — PSM-12088 re-run of the Admin sub-user check + server-side check of remote-login sessions
env: beta

> Rule: an account may add a mailbox only if it has ≥1 ACTIVE SUB-MAILBOX (non-owner mailbox with Active = Yes). Not eligible → "Add Mailbox" unavailable + "Sorry, the account is not eligible to add a new mailbox at this time."; API rejection expected as HTTP 403 with that message (user, 2026-10-19).
> INTENDED (user, 2026-10-19): a newly added sub-user is created INACTIVE (Active = No) — not a bug. Operators have NO Manage Mailboxes in remote sessions — intended (not a bug).
> Accounts (password from environments/beta.json, never print): testingmore@softxpertdev.com = Admin sub-user of tj@'s account 377 (eligible). abdelrhman@softxpertdev.com = owner of 600811 (not eligible). tj@softxpertdev.com = owner of 377.
> Manager: https://managerbeta.postscanmail.com/ (manager_super_admin, username helmy) → Customers → search → click name → green "Remote Login" (new tab). Operator: https://operatorbeta.postscanmail.com/ (operator_admin) → Customers → Search → "Remote Login" icon in the row. Remote login may stall on /login — wait 30 s, retry once.
> TOKEN CAPTURE (never print the token): in the remote tab, `npx playwright-cli -s=$SESSION state-save "$SESSION_DIR/state-tmp.json"`, then `node -e` reads localStorage "auth_token" for origin https://appbeta.postscanmail.com from that file and writes it to .env as PSM_TOKEN_MGRREMOTE / PSM_TOKEN_OPREMOTE (replace the line if present), printing only its length; then DELETE state-tmp.json. If the tab list shows several tabs, select the appbeta tab first.
> API runner: `node C:/Users/Lenovo/.claude/plugins/cache/elgazzar-plugins/agentex/0.23.0/skills/api-integration/scripts/run_api.js --entry <catalog>.<request> --param k=v … --log "$SESSION_DIR/logs/<charter>-<n>.log"` (catalogs integration/psm/psm_mgrremote_api.json, psm_opremote_api.json). Record status + message.
> WRITES ALLOWED (user): beta is a test server. Emails qa.psm12088.<id>@softxpertdev.com as named below, first name QA. Keep created users (no delete / no edit). Never click Close Account / Reopen Account. Do not delete the shared .playwright-cli folder.

## Charter 4 (re-run): Admin sub-user of an eligible account can add a mailbox (UI)
1. Log in as testingmore@softxpertdev.com. Open SETTINGS → Account Settings → Manage Mailboxes (https://appbeta.postscanmail.com/settings/manage-mailboxes). Screenshot; record whether Add Mailbox is enabled (class disabledButton? tooltip?).
2. Click "Add Mailbox", fill First name QA, Last name "PSM12088 4", email qa.psm12088.4@softxpertdev.com, Administrator = No, submit. Capture the network request (status + body).
3. Expected: success message; the new mailbox is listed with Active = No (intended). Existing mailboxes unchanged (compare the list before/after). Screenshot.

## Charter R6: Manager remote session into a not-eligible customer — server check
1. Manager → Remote Login into abdelrhman@softxpertdev.com (customer 600811). Confirm the remote tab is logged in as abdelrhman@.
2. Capture the remote token → PSM_TOKEN_MGRREMOTE.
3. api: psm-mgrremote.me() → record the identity (user id, any impersonation fields).
4. api: psm-mgrremote.create-user(account_id=600811, first_name=QA, last_name=PSM12088 R6, email=qa.psm12088.r6@softxpertdev.com) → expect 403 + not-eligible message; nothing created.

## Charter R7: Operator remote session — server check (UI has no Manage Mailboxes, by design)
1. Operator → Customers → Search abdelrhman@softxpertdev.com → Remote Login. Capture the token → PSM_TOKEN_OPREMOTE.
2. api: psm-opremote.me() → record identity.
3. api: psm-opremote.create-user(account_id=600811, first_name=QA, last_name=PSM12088 R7, email=qa.psm12088.r7@softxpertdev.com) → expect 403 (not eligible).
4. Operator → Remote Login into tj@softxpertdev.com (377, eligible). Capture the token → PSM_TOKEN_OPREMOTE (overwrite).
5. api: psm-opremote.create-user(account_id=377, first_name=QA, last_name=PSM12088 R7b, email=qa.psm12088.r7b@softxpertdev.com) → RECORD the result exactly (status, body, created user). Operators are not meant to add mailboxes from the UI; report a 2xx as a finding for the orchestrator to raise with the user (do not label it a defect yourself).

## Charter R8: Manager remote into the eligible customer — created mailbox state
1. Manager → Remote Login into tj@softxpertdev.com. Capture token → PSM_TOKEN_MGRREMOTE (overwrite).
2. api: psm-mgrremote.create-user(account_id=377, first_name=QA, last_name=PSM12088 R8, email=qa.psm12088.r8@softxpertdev.com) → expect 2xx, active = 0.
