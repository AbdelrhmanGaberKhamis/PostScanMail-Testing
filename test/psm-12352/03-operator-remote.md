Target: https://operatorbeta.postscanmail.com/
Type: Zephyr PSM-12352 — Integrations menu & Zapier screen
env: beta
Source: zephyr/PSM-12352_Integrations_Zapier_Zephyr.csv

> App facts (verified in case 1): in the customer Mailbox, Integrations is a group in the SETTINGS side menu (click "SETTINGS", scroll the settings menu to "Integrations" → "Developer API", "Zapier"). Zapier page: https://appbeta.postscanmail.com/settings/integrations/zapier .
> Known run-wide console noise, already logged as a separate bug (record it, do not raise it again): 404s on ml-api-beta …/stores/6/actions/logo|favicon, …/items/<id>/images/…, cloudfront …/v1/Zoho, and the HelpScout Beacon init failure. Any OTHER console error or failed request is a defect.
> SAFETY: on the Zapier website only reach the page — never sign in to Zapier, never authorize, never create a Zap. Never change roles, users, customer data or account settings. Remote login into the customer account is allowed.

## Scenario 2: check that operator should see the Integrations section when remotely logged into a customer account
1. Open the Operator portal and log in as operator_admin.
2. Find the customer account tj@softxpertdev.com (account_owner's customer account) in the customers list and use the remote-login action for it.
3. In the customer Mailbox (remote session), click SETTINGS.
4. Verify the Integrations section with Zapier is displayed.

## Scenario 6: check that operator should open the Zapier page when remotely logged into a customer account
1. In the remote session (repeat the remote login if needed), open SETTINGS → Integrations → Zapier.
2. Verify the Zapier page opens, and record the state shown.

## Scenario 21: check that the system should remove operator access to Integrations when the remote login session ends
1. In the remote session, end it (exit remote login / log out of the customer Mailbox).
2. In the same browser session, navigate directly to https://appbeta.postscanmail.com/settings/integrations/zapier .
3. Verify the Zapier page is NOT displayed (redirect to login, or 401/unauthorized).
