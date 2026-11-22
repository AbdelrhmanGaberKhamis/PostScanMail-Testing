Target: https://appbeta.postscanmail.com/login
Type: Zephyr PSM-12361 — Display Connected Zaps
env: beta
Source: zephyr/PSM-12361_Display_Connected_Zaps_Zephyr.csv (scenario names = Zephyr case names, keep them verbatim in the report)

> App facts (verified 2026-10-14): Mailbox login https://appbeta.postscanmail.com/login (Email + Password, "Log in"); after login an "Account Security" 2FA popup (click Cancel — never enable 2FA) and a "Share Your Feedback" popup (close with X) may appear. Zapier page: SETTINGS → Integrations → Zapier = https://appbeta.postscanmail.com/settings/integrations/zapier . Connected state shows counters (Total Zaps / Zapier Connections / Active Zaps / "Disable Zaps") and a "Zapier Connections" table (Mailboxes / Connected Zaps / Last Connected On / Details). "Details" opens /settings/integrations/zapier/{userId}: breadcrumb "Zapier / <name>", counters, a "Status" <select> filter (All / Active / Disabled, default Active), and a Connected Zaps list (Connected Zaps / Created on / Last Triggered / Status / Usage), 5 rows per page with numbered pages. Zap rows are NOT HTML <table> rows — read them from page text or by role. Data API: GET ml-api-beta.maillabs.com/api/v2/accounts/{accountId}/automation-trigger-subscriptions[...]/summary|users/{userId}.
> Accounts (all Mailbox passwords 12345678 — never print them): abdelrhman@softxpertdev.com = account 600811, user 577211, 1 Zapier user with 26 Zaps (5 Active / 21 Disabled). tj@softxpertdev.com = account 377 (owner): Zapier users listed = "testing zapier" testingmore@ (user 776684, 1 Zap), Molly Greene mollylgreene@ (user 155852, 2 Zaps), Thomas Ferguson tj@ (user 465, 1 Zap); totals 4 / 3 connections / 3 active / 1 disabled. Same account: connectwithno@ ("connect no zaps", a Zapier connection with NO Zaps), support@ (Regular Sub-user, no connection), testingmore1@ ("testing zapier1", mailbox Active = No). Manage Mailboxes page: SETTINGS → Account Settings → Manage Mailboxes.
> Known bugs already filed (if a scenario hits them, the verdict is still FAIL, but cite the key instead of raising a new defect): PSM-12489 (Details URL for a user outside the account renders a broken empty page instead of not-found), PSM-12490 ("Disable Zaps" label and "4 Usage" values), D1 (Remote Login sometimes stalls on the Mailbox login page — if it stalls, wait 30 s, then try Remote Login once more before calling it). Displayed times follow the account's time zone (not a defect by itself).
> Known console noise (record, do not raise): 404s on ml-api-beta …/stores/6/actions/logo|favicon, …/items/<id>/images/…, cloudfront …/v1/Zoho, HelpScout Beacon init failure.
> SAFETY: read-only. Never click "Connect with Zapier", never sign in to Zapier, never turn Zaps on/off, never add/edit/delete mailboxes, users, roles or account settings, never close or reopen accounts.

## Scenario 2: check that user should view the Connected Zaps section when the customer account is suspended
1. Log in as guyst.victor@softxpertdev.com (suspended account). Record any suspension banner or restriction.
2. Open SETTINGS → Integrations → Zapier (or the URL directly if the menu is restricted). Verify the Connected Zaps ("Zapier Connections") section is displayed for the suspended account; open one Details if present.

## Scenario 3: check that the system should redirect an unauthenticated user to login when opening a Zapier Details URL
1. In a fresh logged-out session (verify no auth token) open https://appbeta.postscanmail.com/settings/integrations/zapier/577211.
2. Verify redirect to /login and no Zap data (capture network).

## Scenario 5: check that the system should block a Regular Sub-user from opening a Zap Details URL
1. Log in as support@softxpertdev.com (Regular Sub-user of account 377).
2. Open https://appbeta.postscanmail.com/settings/integrations/zapier/776684 (a connected user of the same account). Verify no Zap details are shown; record status codes and where the user ends (expected 401 / default page).

## Scenario 21: check that the system should not expose another account user Zap details via the Details URL
1. Log in as tj@softxpertdev.com (account 377). Open https://appbeta.postscanmail.com/settings/integrations/zapier/577211 (a user of account 600811).
2. Verify no data from account 600811 is shown; record API status codes (expected 401/404) and the page rendering (an empty shell is PSM-12489).
