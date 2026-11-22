Target: https://appbeta.postscanmail.com/mail/inbox
Type: Zephyr PSM-12352 — Integrations menu & Zapier screen
env: beta
Source: zephyr/PSM-12352_Integrations_Zapier_Zephyr.csv
stateful — run in order, in one session

> App facts (verified in case 1): Integrations is a group in the SETTINGS side menu (click "SETTINGS", scroll the settings menu to "Integrations" → "Developer API", "Zapier"). Zapier page: https://appbeta.postscanmail.com/settings/integrations/zapier . Mailbox login: Email + Password fields, "Log in" button.
> Known run-wide console noise, already logged as a separate bug (record it, do not raise it again): 404s on ml-api-beta …/stores/6/actions/logo|favicon, …/items/<id>/images/…, cloudfront …/v1/Zoho, and the HelpScout Beacon init failure. Any OTHER console error or failed request is a defect.
> SAFETY: on the Zapier website only reach the page — never sign in to Zapier, never authorize, never create a Zap. Never change roles, users or account settings.

## Scenario 11: check that the system should display the initial Zapier connection content when no connection exists
1. Log in as account_owner and open SETTINGS → Integrations → Zapier.
2. Verify the initial (not connected) content is displayed. If a connected state is shown instead, report it and mark scenarios 12–16 BLOCKED (precondition not met).

## Scenario 12: check that user should see the "Connect with Zapier" action in the initial state
1. On the Zapier page, verify a "Connect with Zapier" button is visible and enabled.

## Scenario 13: check that user should be redirected to the Zapier website when clicking "Connect with Zapier"
1. Click "Connect with Zapier" (capture network calls, and whether it opens a new tab or uses the same tab).
2. Verify the user lands on a zapier.com page. Do NOT sign in or authorize. Screenshot it.

## Scenario 14: check that the system should not create a Zapier connection by only opening the Zapier page
1. Return to PostScan Mail, navigate away to Inbox, then reopen the Zapier page.
2. Verify the initial state is still shown. (The Zapier-side check is BLOCKED: no QA Zapier account.)

## Scenario 15: check that the system should keep the initial state when the user cancels the connection on the Zapier website
1. Click "Connect with Zapier", then close the Zapier tab / go back without doing anything on Zapier.
2. Reopen the PostScan Mail Zapier page and verify the initial state with "Connect with Zapier" is still shown.

## Scenario 16: check that the system should not open multiple Zapier sessions when "Connect with Zapier" is clicked repeatedly
1. On the Zapier page, click "Connect with Zapier" rapidly 3 times (count opened tabs/pages and navigations).
2. Verify a single redirect/tab results with no errors, and the PostScan Mail page still shows the initial state.
