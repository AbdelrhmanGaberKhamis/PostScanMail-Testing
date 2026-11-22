Target: https://managerbeta.postscanmail.com/
Type: Zephyr PSM-12352 — Integrations menu & Zapier screen
env: beta
Source: zephyr/PSM-12352_Integrations_Zapier_Zephyr.csv

> App facts (verified in case 1): in the customer Mailbox, Integrations is a group in the SETTINGS side menu (click "SETTINGS", scroll the settings menu to "Integrations" → "Developer API", "Zapier"). Zapier page: https://appbeta.postscanmail.com/settings/integrations/zapier .
> Known run-wide console noise, already logged as a separate bug (record it, do not raise it again): 404s on ml-api-beta …/stores/6/actions/logo|favicon, …/items/<id>/images/…, cloudfront …/v1/Zoho, and the HelpScout Beacon init failure. Any OTHER console error or failed request is a defect.
> SAFETY: on the Zapier website only reach the page — never sign in to Zapier, never authorize, never create a Zap. Never change roles, users, customer data or account settings. Remote login into the customer account is allowed.

## Scenario 3: check that manager should see the Integrations section when remotely logged into a customer account
1. Open the Manager portal and log in as manager_super_admin (username + password).
2. Find the customer account tj@softxpertdev.com and use the remote-login action for it.
3. In the customer Mailbox (remote session), click SETTINGS.
4. Verify the Integrations section with Zapier is displayed.

## Scenario 7: check that manager should open the Zapier page when remotely logged into a customer account
1. In the remote session, open SETTINGS → Integrations → Zapier.
2. Verify the Zapier page opens, and record the state shown.
