Target: https://appbeta.postscanmail.com/login
Type: Exploratory charters — PSM-12484 Zapier updates: 01 Access & permissions (remote login), 02 Integrations menu (Developer API)
env: beta

> STORY PSM-12484 (Done, R93 S2):
> 01 — Operators remotely logged into a mailbox cannot see the Zapier screen in the side menu; the restriction applies only to the remote-login session and does not change the operator's own permissions outside that session.
> 02 — Developer API is displayed under Integrations, alongside Zapier; each integration opens its own screen and respects its existing access permissions.
> NOTE: this makes earlier finding D12 ("Developer API in Integrations is not in Figma") EXPECTED behaviour.
> Beta detail & account handles: test/psm-12352/*.md, test/psm-12361/03-access.md, 04-remote.md. Accounts (environments/beta.json, never print passwords): owner tj@softxpertdev.com (account 377), Admin testingmore@softxpertdev.com, regular sub-user support@softxpertdev.com, abdelrhman@softxpertdev.com (600811), operator_admin anaheim-admin@softxpertdev.com, manager helmy. Operator: https://operatorbeta.postscanmail.com/, Manager: https://managerbeta.postscanmail.com/.
> API: catalogs integration/psm (psm-owner, psm-admin, psm-subuser, psm-notelig, psm-opremote, psm-mgrremote, psm-noauth). Remote tokens: in the remote tab `playwright-cli state-save` → node writes localStorage auth_token to .env as PSM_TOKEN_OPREMOTE / PSM_TOKEN_MGRREMOTE (print only length) → delete the state file. The Zapier summary endpoint needs integration_id (capture the exact request the Zapier page sends: GET …/accounts/{id}/automation-trigger-subscriptions/summary?integration_id=…).

## A1: Operator remote session — Zapier hidden
1. Operator → Customers → tj@softxpertdev.com (and abdelrhman@) → Remote Login. SETTINGS menu: Integrations shows Developer API, NOT Zapier. Direct URL https://appbeta.postscanmail.com/settings/integrations/zapier and a Zap Details URL (/settings/integrations/zapier/<user id>) → refused/redirected, no Zapier data rendered.
2. Senior check: with the Operator remote token, replay the Zapier summary / list requests the owner's Zapier page sends → record status (expected refused; a 200 with Zap data = finding to report as QUESTION/defect candidate).
## A2: Operator permissions outside the session unchanged
1. In the Operator portal itself (not remote): menus/screens the operator had before still work (Customers, Mail, Quality Control, Upload). Nothing Zapier-related exists there (record).
## A3: Manager remote session (control)
1. Manager → Customers → tj@ → Remote Login: Integrations shows Developer API AND Zapier; Zapier opens with data.
## A4: Integrations menu — Developer API next to Zapier
1. As owner tj@, Admin testingmore@, abdelrhman@: SETTINGS → Integrations lists Developer API and Zapier (record order). Developer API opens its own screen (https://appbeta.postscanmail.com/settings/developer-api), Zapier opens Zapier.
2. Regular sub-user support@: record what Integrations shows and whether Developer API / Zapier URLs are reachable (compare with beta PSM-12352 behaviour: sub-user had no Zapier) — "respects its existing access permissions".
3. Responsive 375 / 768: menu items visible.
