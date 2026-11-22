Target: https://appbeta.postscanmail.com/login
Type: Zephyr PSM-12361 — Display Connected Zaps
env: beta
Source: zephyr/PSM-12361_Display_Connected_Zaps_Zephyr.csv (scenario names = Zephyr case names, keep them verbatim in the report)

> App facts (verified 2026-10-14): Mailbox login https://appbeta.postscanmail.com/login (Email + Password, "Log in"); after login an "Account Security" 2FA popup (click Cancel — never enable 2FA) and a "Share Your Feedback" popup (close with X) may appear. Zapier page: SETTINGS → Integrations → Zapier = https://appbeta.postscanmail.com/settings/integrations/zapier . Connected state shows counters (Total Zaps / Zapier Connections / Active Zaps / "Disable Zaps") and a "Zapier Connections" table (Mailboxes / Connected Zaps / Last Connected On / Details). "Details" opens /settings/integrations/zapier/{userId}: breadcrumb "Zapier / <name>", counters, a "Status" <select> filter (All / Active / Disabled, default Active), and a Connected Zaps list (Connected Zaps / Created on / Last Triggered / Status / Usage), 5 rows per page with numbered pages. Zap rows are NOT HTML <table> rows — read them from page text or by role. Data API: GET ml-api-beta.maillabs.com/api/v2/accounts/{accountId}/automation-trigger-subscriptions[...]/summary|users/{userId}.
> Accounts (all Mailbox passwords 12345678 — never print them): abdelrhman@softxpertdev.com = account 600811, user 577211, 1 Zapier user with 26 Zaps (5 Active / 21 Disabled). tj@softxpertdev.com = account 377 (owner): Zapier users listed = "testing zapier" testingmore@ (user 776684, 1 Zap), Molly Greene mollylgreene@ (user 155852, 2 Zaps), Thomas Ferguson tj@ (user 465, 1 Zap); totals 4 / 3 connections / 3 active / 1 disabled. Same account: connectwithno@ ("connect no zaps", a Zapier connection with NO Zaps), support@ (Regular Sub-user, no connection), testingmore1@ ("testing zapier1", mailbox Active = No). Manage Mailboxes page: SETTINGS → Account Settings → Manage Mailboxes.
> Known bugs already filed (if a scenario hits them, the verdict is still FAIL, but cite the key instead of raising a new defect): PSM-12489 (Details URL for a user outside the account renders a broken empty page instead of not-found), PSM-12490 ("Disable Zaps" label and "4 Usage" values), D1 (Remote Login sometimes stalls on the Mailbox login page — if it stalls, wait 30 s, then try Remote Login once more before calling it). Displayed times follow the account's time zone (not a defect by itself).
> Known console noise (record, do not raise): 404s on ml-api-beta …/stores/6/actions/logo|favicon, …/items/<id>/images/…, cloudfront …/v1/Zoho, HelpScout Beacon init failure.
> SAFETY: read-only. Never click "Connect with Zapier", never sign in to Zapier, never turn Zaps on/off, never add/edit/delete mailboxes, users, roles or account settings, never close or reopen accounts.

## Scenario 16: check that the system should display all Zaps connected to the selected user Zapier connection
1. Log in as abdelrhman@softxpertdev.com and open Zapier → Details on the mailbox row (/settings/integrations/zapier/577211).
2. Set Status "All", walk every page and collect all Zaps (name, created on, last triggered, status, usage). Verify the count equals "Total Zaps" (26).

## Scenario 17: check that the system should display multiple Zaps from the same connection as separate rows
1. Verify Zaps with the same trigger name (e.g. several "New Mail Received") are listed as separate rows.

## Scenario 18: check that the system should show a Total Zaps count equal to all Zaps of the selected user
1. Verify Details "Total Zaps" = number of Zaps collected with "All" = Connected Zaps count of the row on the Zapier page.

## Scenario 19: check that the system should include Active and Disabled Zaps in the Total Zaps count
1. Verify Total Zaps = Active Zaps + Disabled ("Disable") Zaps (expected 26 = 5 + 21).

## Scenario 23: check that the system should display the Zap name or trigger name for each Connected Zap
1. Verify every row shows a non-empty Zap / trigger name.

## Scenario 24: check that the system should display Created On in MM/DD/YYYY HH:MM AM/PM format
1. Verify every "Created on" value matches MM/DD/YYYY HH:MM AM/PM (e.g. 10/13/2026 02:32 PM). Record the actual format seen.

## Scenario 25: check that the system should display Last Triggered in MM/DD/YYYY HH:MM AM/PM format
1. Verify every triggered "Last Triggered" value matches MM/DD/YYYY HH:MM AM/PM. Record the actual format seen.

## Scenario 26: check that the system should display a clear empty value for Last Triggered when a Zap was never triggered
1. For Zaps never triggered, verify a clear placeholder (e.g. "N/A") and no invalid date.

## Scenario 28: check that the system should sort Zaps from newest to oldest
1. With Status "All", verify Created On is in descending order across all pages.

## Scenario 29: check that user should filter Zaps by "All" status
1. Select "All": verify Active and Disabled Zaps are listed and the total across pages = Total Zaps.

## Scenario 30: check that user should filter Zaps by "Active" status
1. Select "Active": verify only Active Zaps are listed and the count = Active Zaps.

## Scenario 31: check that user should filter Zaps by "Disabled" status
1. Select "Disabled": verify only Disabled Zaps are listed and the count = Disabled Zaps.

## Scenario 32: check that user should navigate between pages of the Zap list
1. With "All", move next / previous through the pages; verify no Zap is duplicated or skipped.

## Scenario 33: check that user should return to the Zapier page using the breadcrumb on the Details page
1. Click "Zapier" in the breadcrumb; verify the Zapier page with the "Zapier Connections" table.

## Scenario 34: check that the system should keep the user on the Zap Details page after refreshing the browser
1. On Details press reload; verify the same Details page and data.

## Scenario 35: check that the system should display "Active" for a Zap that is turned on in Zapier
1. Verify Zaps in the Active filter show the "Active" status label and icon.
