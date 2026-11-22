Target: https://appbeta.postscanmail.com/mail/inbox
Type: Zephyr PSM-12352 — Integrations menu & Zapier screen
env: beta
Source: zephyr/PSM-12352_Integrations_Zapier_Zephyr.csv

> App facts (verified in case 1): Integrations is a group in the SETTINGS side menu (click "SETTINGS" in the main side menu, scroll the settings menu to "Integrations" → "Developer API", "Zapier"). Zapier page: https://appbeta.postscanmail.com/settings/integrations/zapier . Mailbox login: Email + Password fields, "Log in" button.
> Known run-wide console noise, already logged as a separate bug (record it, do not raise it again): 404s on ml-api-beta …/stores/6/actions/logo|favicon, …/items/<id>/images/…, cloudfront …/v1/Zoho, and the HelpScout Beacon init failure. Any OTHER console error or failed request is a defect.
> SAFETY: on the Zapier website only reach the page — never sign in to Zapier, never authorize, never create a Zap. Never change roles, users or account settings.

## Scenario A1: check that user should see the Integrations section when logged in as Admin
1. Log in to Mailbox as admin_user.
2. Click SETTINGS and scroll the settings menu.
3. Verify the "Integrations" section is displayed (computed visible) with "Zapier" under it.

## Scenario A2: check that user should open the Zapier page when selecting Zapier as Admin
1. Log in as admin_user.
2. Open SETTINGS → Integrations → Zapier.
3. Verify the Zapier page opens, and record which state is shown (initial "Connect with Zapier" or connected).

## Scenario A3: check that user should see only their own Zapier connection state as Admin
1. Log in as admin_user and open the Zapier page.
2. Record the state shown. Expected: it reflects the Admin's own connection. No published Zap exists for account_owner, so this run can only confirm the Admin sees the initial state; report the cross-user part as BLOCKED (no QA Zapier account).
