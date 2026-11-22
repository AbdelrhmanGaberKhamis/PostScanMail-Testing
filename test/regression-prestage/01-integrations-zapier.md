Target: https://app-prestage.postscanmail.com/login
Type: Focused regression on PRESTAGE — PSM-12352 (Integrations menu & Zapier screen) + PSM-12361 (Display Connected Zaps)
env: prestage

> Detailed beta steps (adapt URLs to prestage): test/psm-12352/*.md and test/psm-12361/*.md; Zephyr: zephyr/PSM-12352_Integrations_Zapier_Zephyr.csv, zephyr/PSM-12361_Display_Connected_Zaps_Zephyr.csv.
> Prestage: Mailbox https://app-prestage.postscanmail.com, Operator https://operator-prestage.postscanmail.com, Manager https://manager-prestage.postscanmail.com, API https://ml-api-prestage.maillabs.com/api/v2. Accounts: environments/prestage.json (mailbox_user abdelrhman@softxpertdev.com; operator_admin; manager_super_admin) — never print passwords.
> RULES (user): Operators must NOT access the Zapier page (menu or direct URL), including in remote sessions. Beta findings to RE-VERIFY (record Fixed / Still present): D1 remote login falls back to Mailbox login; D2 "Connect with Zapier" opens zapier.com home; D3 repeated clicks open several tabs; D4 (PSM-12488) run-on bullet "No custom development connect in minutes, no code required."; D6 Zapier tab opened without noopener; D7 orphan "about" line on tablet/mobile; D12 "Developer API" in Integrations menu (not in Figma); D13 Operator remote session can open Zapier by direct URL; D14 (PSM-12489) Details page of a user outside the account renders broken/empty; D15 (PSM-12490) "Disable Zaps" label / "4 Usage"; D16 dates not MM/DD/YYYY HH:MM AM/PM; D18 closed account shows "Connected"; D21 "Zapier Connections" counter overflow at 1024; D19/D20/D22/D23 were fixed on beta — confirm.
> If a check needs another account (Admin / regular sub-user / Zapier-connected user), use the accounts in environments/prestage.json only if their notes say "verified on prestage"; otherwise mark it NOT RUN (another session is preparing accounts). Writes allowed. Keep traffic light.

## R1: Integrations menu & Zapier screen (owner abdelrhman@)
1. SETTINGS → Integrations shows Zapier (and record whether Developer API is there — D12). Open https://app-prestage.postscanmail.com/settings/integrations/zapier: not-connected or connected state renders; texts vs beta (D4 bullet, D7 at 768/375).
2. "Connect with Zapier": where it goes (D2), rel/noopener (D6), double click → tabs (D3). Don't complete a Zapier login.

## R2: Connected Zaps (PSM-12361)
1. If abdelrhman@ is connected to Zapier on prestage: list of connected mailboxes/zaps, counters, Details page (usage, dates format D16, labels D15, subtitle D22, capitalisation D23), Details by direct URL (D20), widths 1280/1366 (D19) and 1024 (D21). If not connected: record the not-connected state and mark R2 NOT RUN (no Zapier connection on prestage).
2. Details page for a user id outside the account (D14).

## R3: Role access
1. Operator (operator_admin) → Customers → abdelrhman@ → Remote Login: no Integrations/Zapier in the menu; direct URL https://app-prestage.postscanmail.com/settings/integrations/zapier must be refused (D13). Also confirm remote login lands logged in (D1).
2. Manager → Customers → abdelrhman@ → Remote Login: Zapier visible/allowed (Managers can).
3. Admin / regular sub-user (if verified accounts exist): Admin sees Zapier; record regular sub-user behaviour vs beta.

## R4: Auth & API
1. Logged out: direct URL /settings/integrations/zapier → redirected to login.
2. API (psm-pre-notelig catalog): `me` 200; psm-pre-noauth.me → 401; psm-pre-invalid.me → 401 (record status).
