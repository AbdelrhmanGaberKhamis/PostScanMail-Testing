Target: https://managerbeta.postscanmail.com/
Type: Zephyr PSM-12361 — Display Connected Zaps
env: beta
Source: zephyr/PSM-12361_Display_Connected_Zaps_Zephyr.csv (scenario names = Zephyr case names, keep them verbatim in the report)

> App facts (verified 2026-10-14): Mailbox login https://appbeta.postscanmail.com/login (Email + Password, "Log in"); after login an "Account Security" 2FA popup (click Cancel — never enable 2FA) and a "Share Your Feedback" popup (close with X) may appear. Zapier page: SETTINGS → Integrations → Zapier = https://appbeta.postscanmail.com/settings/integrations/zapier . Connected state shows counters (Total Zaps / Zapier Connections / Active Zaps / "Disable Zaps") and a "Zapier Connections" table (Mailboxes / Connected Zaps / Last Connected On / Details). "Details" opens /settings/integrations/zapier/{userId}: breadcrumb "Zapier / <name>", counters, a "Status" <select> filter (All / Active / Disabled, default Active), and a Connected Zaps list (Connected Zaps / Created on / Last Triggered / Status / Usage), 5 rows per page with numbered pages. Zap rows are NOT HTML <table> rows — read them from page text or by role. Data API: GET ml-api-beta.maillabs.com/api/v2/accounts/{accountId}/automation-trigger-subscriptions[...]/summary|users/{userId}.
> Accounts (all Mailbox passwords 12345678 — never print them): abdelrhman@softxpertdev.com = account 600811, user 577211, 1 Zapier user with 26 Zaps (5 Active / 21 Disabled). tj@softxpertdev.com = account 377 (owner): Zapier users listed = "testing zapier" testingmore@ (user 776684, 1 Zap), Molly Greene mollylgreene@ (user 155852, 2 Zaps), Thomas Ferguson tj@ (user 465, 1 Zap); totals 4 / 3 connections / 3 active / 1 disabled. Same account: connectwithno@ ("connect no zaps", a Zapier connection with NO Zaps), support@ (Regular Sub-user, no connection), testingmore1@ ("testing zapier1", mailbox Active = No). Manage Mailboxes page: SETTINGS → Account Settings → Manage Mailboxes.
> Known bugs already filed (if a scenario hits them, the verdict is still FAIL, but cite the key instead of raising a new defect): PSM-12489 (Details URL for a user outside the account renders a broken empty page instead of not-found), PSM-12490 ("Disable Zaps" label and "4 Usage" values), D1 (Remote Login sometimes stalls on the Mailbox login page — if it stalls, wait 30 s, then try Remote Login once more before calling it). Displayed times follow the account's time zone (not a defect by itself).
> Known console noise (record, do not raise): 404s on ml-api-beta …/stores/6/actions/logo|favicon, …/items/<id>/images/…, cloudfront …/v1/Zoho, HelpScout Beacon init failure.
> SAFETY: read-only. Never click "Connect with Zapier", never sign in to Zapier, never turn Zaps on/off, never add/edit/delete mailboxes, users, roles or account settings, never close or reopen accounts.
> Remote login: Manager (https://managerbeta.postscanmail.com/, manager_super_admin) → Customers → search the customer email → open the customer (click the name) → green "Remote Login" button on the Profile tab (opens a new tab /remote-login → Mailbox). Operator (https://operatorbeta.postscanmail.com/, operator_admin) → Customers → Search box → "Remote Login" icon in the last column of the row. Operators must NOT access Zapier (user rule 2026-10-14).

## Scenario 38: check that manager should view the Connected Zaps of the customer account when remotely logged in
1. Log in to the Manager portal as manager_super_admin and remote-login into abdelrhman@softxpertdev.com.
2. In the remote tab open SETTINGS → Integrations → Zapier and then Details. Verify the connected state, the table and the Zaps are visible.

## Scenario 39: check that the system should keep the Connected Zaps associated with the accessed customer account during manager remote login
1. Verify the counters and rows equal the customer's own data (26 / 1 / 5 / 21; row "Abdelrhman Is Testing") and the Details URL user id is 577211.

## Scenario 40: check that operator should not see Zapier or Connected Zaps when remotely logged into a customer account
1. Log in to the Operator portal as operator_admin and remote-login into abdelrhman@softxpertdev.com.
2. In the remote tab open SETTINGS and scroll to Integrations. Verify "Zapier" is not listed.

## Scenario 41: check that the system should block operator from opening the Zapier page and Zap Details URLs when remotely logged in
1. In the operator remote tab open https://appbeta.postscanmail.com/settings/integrations/zapier, then /settings/integrations/zapier/577211.
2. Verify no Zapier content or Zap data is displayed (expected denied / redirect). Record the API status codes of automation-trigger-subscriptions calls (200 with data = FAIL; the page-level part is already known as D13 on PSM-12352).

## Scenario 42: check that manager should still see the mailboxes that had Zaps when remotely logged into a closed account
1. As the Manager, search for sp_ashworth@softxpert.com (closed account) and remote-login. If Remote Login is not offered for closed accounts, mark BLOCKED with that reason.
2. Open SETTINGS → Integrations → Zapier. Verify the mailboxes that had Zaps are listed.

## Scenario 43: check that the system should show all Zaps of a closed account as "Disabled"
1. In the closed-account remote session open each Details with Status "All": verify every Zap is "Disabled".

## Scenario 44: check that the system should show the Zapier connection as "Revoked" for a closed account
1. Verify the connection status shows "Revoked" on the Zapier page and/or the Details page.
