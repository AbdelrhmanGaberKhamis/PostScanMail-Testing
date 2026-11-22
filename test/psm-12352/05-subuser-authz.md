Target: https://appbeta.postscanmail.com/mail/inbox
Type: Zephyr PSM-12352 — Integrations menu & Zapier screen
env: beta
Source: zephyr/PSM-12352_Integrations_Zapier_Zephyr.csv

> App facts (verified in case 1): for an Account Owner, Integrations is a group in the SETTINGS side menu ("Integrations" → "Developer API", "Zapier"). Zapier page: https://appbeta.postscanmail.com/settings/integrations/zapier ; Developer API: https://appbeta.postscanmail.com/settings/developer-api . Mailbox login: Email + Password fields, "Log in" button.
> Known run-wide console noise, already logged as a separate bug (record it, do not raise it again): 404s on ml-api-beta …/stores/6/actions/logo|favicon, …/items/<id>/images/…, cloudfront …/v1/Zoho, and the HelpScout Beacon init failure. Any OTHER console error or failed request is a defect.
> Expected for unauthorized access (project rule): 401 and redirect to the default page when applicable. Capture network responses (status codes) for each direct-URL attempt.
> SAFETY: never change roles, users or account settings.

## Scenario U1: check that the system should hide the Integrations section from a Regular Sub-user
1. Log in to Mailbox as sub_user.
2. Check the main side menu, then click SETTINGS (if available) and check the whole settings menu.
3. Verify no "Integrations" section and no "Zapier" / "Developer API" link is visible anywhere.

## Scenario U2: check that the system should block a Regular Sub-user from opening the Integrations page via direct URL
1. Logged in as sub_user, navigate directly to https://appbeta.postscanmail.com/settings/integrations .
2. Verify Integrations content is not displayed; record the status codes (expected 401) and where the user ends up (expected the default page).

## Scenario U3: check that the system should block a Regular Sub-user from opening the Zapier page via direct URL
1. Logged in as sub_user, navigate directly to https://appbeta.postscanmail.com/settings/integrations/zapier .
2. Verify Zapier content and "Connect with Zapier" are NOT displayed; record the status codes (expected 401) and where the user ends up (expected the default page).

## Scenario U4: check that the system should block a Regular Sub-user from opening any integration via direct URL
1. Logged in as sub_user, navigate directly to https://appbeta.postscanmail.com/settings/developer-api .
2. Verify Developer API content is NOT displayed; record the status codes and where the user ends up.

## Scenario U5: check that the system should prevent a Regular Sub-user from managing Zapier connections
1. Logged in as sub_user, confirm no "Connect with Zapier" or any other Zapier management control is reachable through the menus or direct URLs.
