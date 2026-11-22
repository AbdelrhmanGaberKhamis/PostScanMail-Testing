Target: https://appbeta.postscanmail.com/login
Type: Zephyr PSM-12361 — Display Connected Zaps
env: beta
Source: zephyr/PSM-12361_Display_Connected_Zaps_Zephyr.csv (scenario names = Zephyr case names, keep them verbatim in the report)

> App facts (verified 2026-10-14): Mailbox login https://appbeta.postscanmail.com/login (Email + Password, "Log in"); after login an "Account Security" 2FA popup (click Cancel — never enable 2FA) and a "Share Your Feedback" popup (close with X) may appear. Zapier page: SETTINGS → Integrations → Zapier = https://appbeta.postscanmail.com/settings/integrations/zapier . Connected state shows counters (Total Zaps / Zapier Connections / Active Zaps / "Disable Zaps") and a "Zapier Connections" table (Mailboxes / Connected Zaps / Last Connected On / Details). "Details" opens /settings/integrations/zapier/{userId}: breadcrumb "Zapier / <name>", counters, a "Status" <select> filter (All / Active / Disabled, default Active), and a Connected Zaps list (Connected Zaps / Created on / Last Triggered / Status / Usage), 5 rows per page with numbered pages. Zap rows are NOT HTML <table> rows — read them from page text or by role. Data API: GET ml-api-beta.maillabs.com/api/v2/accounts/{accountId}/automation-trigger-subscriptions[...]/summary|users/{userId}.
> Accounts (all Mailbox passwords 12345678 — never print them): abdelrhman@softxpertdev.com = account 600811, user 577211, 1 Zapier user with 26 Zaps (5 Active / 21 Disabled). tj@softxpertdev.com = account 377 (owner): Zapier users listed = "testing zapier" testingmore@ (user 776684, 1 Zap), Molly Greene mollylgreene@ (user 155852, 2 Zaps), Thomas Ferguson tj@ (user 465, 1 Zap); totals 4 / 3 connections / 3 active / 1 disabled. Same account: connectwithno@ ("connect no zaps", a Zapier connection with NO Zaps), support@ (Regular Sub-user, no connection), testingmore1@ ("testing zapier1", mailbox Active = No). Manage Mailboxes page: SETTINGS → Account Settings → Manage Mailboxes.
> Known bugs already filed (if a scenario hits them, the verdict is still FAIL, but cite the key instead of raising a new defect): PSM-12489 (Details URL for a user outside the account renders a broken empty page instead of not-found), PSM-12490 ("Disable Zaps" label and "4 Usage" values), D1 (Remote Login sometimes stalls on the Mailbox login page — if it stalls, wait 30 s, then try Remote Login once more before calling it). Displayed times follow the account's time zone (not a defect by itself).
> Known console noise (record, do not raise): 404s on ml-api-beta …/stores/6/actions/logo|favicon, …/items/<id>/images/…, cloudfront …/v1/Zoho, HelpScout Beacon init failure.
> SAFETY: read-only. Never click "Connect with Zapier", never sign in to Zapier, never turn Zaps on/off, never add/edit/delete mailboxes, users, roles or account settings, never close or reopen accounts.

## Scenario 1: check that user should view the Connected Zaps section when the customer account is active and authenticated
1. Log in as tj@softxpertdev.com (active account 377) and open SETTINGS → Integrations → Zapier.
2. Verify the connected state and the "Zapier Connections" table are displayed (computed visible).

## Scenario 6: check that the system should display only sub-users who have at least one published Zap
1. Open SETTINGS → Account Settings → Manage Mailboxes and record every mailbox (name, email, Active).
2. Open the Zapier page and record every row of "Zapier Connections" (name, email, count, user id from the Details link).
3. Verify every listed user has Connected Zaps of at least 1, and cross-check each listed user's Details "Total Zaps" is at least 1.

## Scenario 7: check that the system should not display sub-users who have no Zapier connection
1. Verify support@softxpertdev.com (no Zapier connection) is NOT listed on the Zapier page.

## Scenario 8: check that the system should display each sub-user with a published Zap in a separate row
1. Verify each listed user appears exactly once, in its own row.

## Scenario 9: check that the system should display the name, email, Connected Zaps count and Details for each listed sub-user
1. For each row verify name, email, Connected Zaps count and a "Details" action are visible. Record any extra columns (e.g. "Last Connected On") as an observation.

## Scenario 10: check that the system should show a Connected Zaps count that includes only the Zaps of that sub-user
1. For each row note the count, open "Details", read "Total Zaps", set Status to "All" and count the Zaps listed across pages.
2. Verify row count = Details Total Zaps = listed Zaps, and that the sum of row counts equals the page "Total Zaps" counter (expected 1 + 2 + 1 = 4).

## Scenario 12: check that user should open the sub-user Zap details when clicking "Details"
1. Click "Details" on the Molly Greene row. Verify the URL is /settings/integrations/zapier/155852 and the breadcrumb and header show Molly Greene with her Zaps.

## Scenario 13: check that the system should not display an incorrect Connected Zaps count when a connection exists with no Zaps
1. Verify connectwithno@softxpertdev.com ("connect no zaps") is not listed with a wrong count (not listed, or listed with 0), and that the page counters (Total Zaps 4, Zapier Connections 3) do not count it.

## Scenario 14: check that the system should not display a deleted mailbox or its Zaps in the Zapier integration
1. Compare the Zapier page rows with the Manage Mailboxes list: any Zapier row whose mailbox is not in Manage Mailboxes is a deleted mailbox still displayed (FAIL).
2. Also check the inactive mailbox testingmore1@ ("testing zapier1", Active = No): record whether it is listed and whether the counters include its Zaps (observation if ambiguous).

## Scenario 20: check that the system should not display Zaps belonging to other PostScan Mail users
1. Open Details for Molly Greene (155852), set Status "All", record her Zaps (name + created on).
2. Open Details for testing zapier (776684) and Thomas Ferguson (465) the same way.
3. Verify no Zap appears under more than one user and each user's list matches their own count.

## Scenario 22: check that the system should not expose another user details when the user ID in the Details URL is changed within the same account
1. Open https://appbeta.postscanmail.com/settings/integrations/zapier/999999999, then /settings/integrations/zapier/1.
2. Verify no Zap data of any other user is shown; record API status codes and what the page renders (an empty shell is the PSM-12489 behaviour).
