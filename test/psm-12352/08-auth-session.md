Target: https://appbeta.postscanmail.com/mail/inbox
Type: Zephyr PSM-12352 — Integrations menu & Zapier screen
env: beta
Source: zephyr/PSM-12352_Integrations_Zapier_Zephyr.csv

> App facts (verified in case 1): Integrations is a group in the SETTINGS side menu. Zapier page: https://appbeta.postscanmail.com/settings/integrations/zapier . Mailbox login page: https://appbeta.postscanmail.com/login (Email + Password fields, "Log in" button).
> Known run-wide console noise, already logged as a separate bug (record it, do not raise it again): 404s on ml-api-beta …/stores/6/actions/logo|favicon, …/items/<id>/images/…, cloudfront …/v1/Zoho, and the HelpScout Beacon init failure. Any OTHER console error or failed request is a defect.
> SAFETY: never change roles, users or account settings. Do not click "Connect with Zapier".

## Scenario 17: check that the system should redirect an unauthenticated user to login when opening the Integrations URL
1. In a fresh, logged-out session, open https://appbeta.postscanmail.com/settings/integrations .
2. Verify a redirect to the login page and no Integrations content.

## Scenario 18: check that the system should redirect an unauthenticated user to login when opening the Zapier URL
1. Logged out, open https://appbeta.postscanmail.com/settings/integrations/zapier .
2. Verify a redirect to the login page and no Zapier content.

## Scenario 19: check that the system should return the user to the Zapier page after logging in from a Zapier direct link
1. Logged out, open the Zapier URL (redirected to login).
2. Log in as account_owner.
3. Record where the user lands; expected the Zapier page (or the default landing page — record which).

## Scenario 20: check that the system should not show the Zapier page via browser back after logout
1. Logged in as account_owner, open the Zapier page.
2. Log out (account menu → log out).
3. Press browser back; verify the Zapier page content is not shown and the user stays on, or returns to, the login page.
