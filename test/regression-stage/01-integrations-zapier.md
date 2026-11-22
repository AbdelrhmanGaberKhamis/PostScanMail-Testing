Target: https://appstage.postscanmail.com/login
Type: Focused regression on STAGE — PSM-12352 (Integrations menu & Zapier screen) + PSM-12361 (Display Connected Zaps)
env: stage

> Detailed beta steps (adapt URLs to stage): test/psm-12352/*.md and test/psm-12361/*.md; Zephyr: zephyr/PSM-12352_Integrations_Zapier_Zephyr.csv, zephyr/PSM-12361_Display_Connected_Zaps_Zephyr.csv.
> Stage: Mailbox https://appstage.postscanmail.com, Operator https://operatorstage.postscanmail.com, Manager https://managerstage.postscanmail.com, API https://ml-api-stage.maillabs.com/api/v2. Accounts: environments/stage.json (mailbox_user abdelrhman@softxpertdev.com; operator_admin; manager_super_admin) — never print passwords.
> RULES (user): Operators must NOT access the Zapier page (menu or direct URL), including in remote sessions. Beta findings to RE-VERIFY (record Fixed / Still present): D1 remote login falls back to Mailbox login; D2 "Connect with Zapier" opens zapier.com home; D3 repeated clicks open several tabs; D4 (PSM-12488) run-on bullet "No custom development connect in minutes, no code required."; D6 Zapier tab opened without noopener; D7 orphan "about" line on tablet/mobile; D12 "Developer API" in Integrations menu (not in Figma); D13 Operator remote session can open Zapier by direct URL; D14 (PSM-12489) Details page of a user outside the account renders broken/empty; D15 (PSM-12490) "Disable Zaps" label / "4 Usage"; D16 dates not MM/DD/YYYY HH:MM AM/PM; D18 closed account shows "Connected"; D21 "Zapier Connections" counter overflow at 1024; D19/D20/D22/D23 were fixed on beta — confirm.
> If a check needs another account (Admin / regular sub-user / Zapier-connected user), use the accounts in environments/stage.json only if their notes say "verified on stage"; otherwise mark it NOT RUN (another session is preparing accounts). Writes allowed. Keep traffic light.

## R1: Integrations menu & Zapier screen (owner abdelrhman@)
1. SETTINGS → Integrations shows Zapier (and record whether Developer API is there — D12). Open https://appstage.postscanmail.com/settings/integrations/zapier: not-connected or connected state renders; texts vs beta (D4 bullet, D7 at 768/375).
2. "Connect with Zapier": where it goes (D2), rel/noopener (D6), double click → tabs (D3). Don't complete a Zapier login.

## R2: Connected Zaps (PSM-12361)
1. If abdelrhman@ is connected to Zapier on stage: list of connected mailboxes/zaps, counters, Details page (usage, dates format D16, labels D15, subtitle D22, capitalisation D23), Details by direct URL (D20), widths 1280/1366 (D19) and 1024 (D21). If not connected: record the not-connected state and mark R2 NOT RUN (no Zapier connection on stage).
2. Details page for a user id outside the account (D14).

## R3: Role access
1. Operator (operator_admin) → Customers → abdelrhman@ → Remote Login: no Integrations/Zapier in the menu; direct URL https://appstage.postscanmail.com/settings/integrations/zapier must be refused (D13). Also confirm remote login lands logged in (D1).
2. Manager → Customers → abdelrhman@ → Remote Login: Zapier visible/allowed (Managers can).
3. Admin / regular sub-user (if verified accounts exist): Admin sees Zapier; record regular sub-user behaviour vs beta.

## R4: Auth & API
1. Logged out: direct URL /settings/integrations/zapier → redirected to login.
2. API (psm-stg-notelig catalog): `me` 200; psm-stg-noauth.me → 401; psm-stg-invalid.me → 401 (record status).

> LESSONS FROM PRESTAGE (2026-10-21/22): account ids differ per server — read them from the app/API, never assume beta ids. Operator anaheim-admin@softxpertdev.com ALREADY works on stage (operator auth 200). abdelrhman@ on stage = account 605699, user 583189. Missing accounts are prepared by the setup session; re-read environments/stage.json for "verified on stage" before using them. If something blocks you, record QUESTION/BLOCKED and continue (regression rule).

## R5: PSM-12484 Zapier updates (regression)
> PSM-12484 (Done): 01 Operators in a remote session cannot see Zapier (only that session); 02 Developer API is shown under Integrations next to Zapier (so D12 is NOT a bug anymore — record it as expected); 03 Connected Zaps = total of active + disabled Zaps (deleted Zaps count as Disabled — user), each once; 04 Connected Zaps list defaults to Active, Disabled/All filters work; 05 shipment trigger mail_ids is an array of objects [{"mail_id":"…"}] (accepted shape; empty case not applicable).
1. Integrations shows Developer API + Zapier for owner/admin; Developer API opens /settings/developer-api; regular sub-user sees neither (as beta).
2. Operator remote session: no Zapier in menu, Zapier URLs redirect; ALSO replay the Zapier API with the Operator remote token (capture localStorage auth_token of the remote appstage tab via state-save → .env PSM_STA_TOKEN_OPREMOTE, print length only): psm-stg-opremote.zapier-summary(account_id=<that customer account>) — on beta this returned 200 with data (open finding); record status + counts. Control: psm-stg-subuser.zapier-summary → expected 403.
3. 03/04/05 need a Zapier-connected mailbox — if none on stage, mark NOT RUN (as on prestage).
