Target: https://appbeta.postscanmail.com/mail/inbox
Type: Zephyr PSM-12352 — Integrations menu & Zapier screen
env: beta
Source: zephyr/PSM-12352_Integrations_Zapier_Zephyr.csv

> App facts (verified in case 1): Integrations is a group in the SETTINGS side menu (click "SETTINGS" in the main side menu, scroll the settings menu to "Integrations" → "Developer API", "Zapier"). Zapier page: https://appbeta.postscanmail.com/settings/integrations/zapier . Mailbox login: Email + Password fields, "Log in" button.
> Known run-wide console noise, already logged as a separate bug (record it, do not raise it again): 404s on ml-api-beta …/stores/6/actions/logo|favicon, …/items/<id>/images/…, cloudfront …/v1/Zoho, and the HelpScout Beacon init failure. Any OTHER console error or failed request is a defect.
> SAFETY: on the Zapier website only reach the page — never sign in to Zapier, never authorize, never create a Zap. Never change roles, users or account settings.

## Scenario 4: check that user should see Zapier listed under the Integrations section
1. Log in to Mailbox as account_owner.
2. Click SETTINGS and scroll to the Integrations section.
3. Verify "Zapier" is listed (computed visible) under Integrations.

## Scenario 5: check that user should open the Zapier page when selecting Zapier as Account Owner
1. Log in to Mailbox as account_owner.
2. Open SETTINGS → Integrations → click "Zapier".
3. Verify the Zapier page opens (URL /settings/integrations/zapier and Zapier content visible).

## Scenario 8: check that the system should keep the user on the Zapier page after refreshing the browser
1. Log in as account_owner and open the Zapier page via the menu.
2. Reload the page.
3. Verify the Zapier page is still displayed with the same state.

## Scenario 9: check that user should open the Zapier page directly via URL when authorized
1. Log in as account_owner.
2. Navigate directly to https://appbeta.postscanmail.com/settings/integrations/zapier .
3. Verify the Zapier page opens.

## Scenario 10: check that user should return to the Integrations section using the browser back button from the Zapier page
1. Log in as account_owner, open SETTINGS, then click Integrations → Zapier.
2. Press browser back.
3. Verify the previous settings page with the Integrations section is displayed (no blank page or error).
