Target: https://appbeta.postscanmail.com/mail/inbox
Type: Zephyr PSM-12352 — Figma conformance re-run (token fixed)
env: beta
Source: zephyr/PSM-12352_Integrations_Zapier_Zephyr.csv

> App facts: Integrations is a group in the SETTINGS side menu (click "SETTINGS", scroll the settings menu to "Integrations" → "Developer API", "Zapier"). Zapier page: https://appbeta.postscanmail.com/settings/integrations/zapier . After login, a 2FA recommendation modal (click Cancel — never enable 2FA) and a "Share Your Feedback" modal (close with X) may appear.
> Figma frame 9034:112265 is named "Zapier" (Mailbox Web file). It shows the Zapier page in the initial (not connected) state, including the side menu.
> Known run-wide console noise (record it, do not raise it again): 404s on ml-api-beta …/stores/6/actions/logo|favicon, …/items/<id>/images/…, cloudfront …/v1/Zoho, and the HelpScout Beacon init failure.
> SAFETY: do not click "Connect with Zapier". Never change roles, users or account settings.

## Scenario F1: check that the system should display the Zapier initial state page matching the Figma design
1. Log in as account_owner and open the Zapier page at a desktop viewport.
2. ui-check: figma 9034:112265 — mode: reference — viewport: desktop

## Scenario F2: check that the system should display the Integrations section matching the Figma design
1. On the Zapier page, scroll the settings menu so the Integrations group (Developer API, Zapier) is visible.
2. ui-check: figma 9034:112265 — mode: reference — viewport: desktop
3. Compare specifically the Integrations group: icon, label, sub-items, active-item highlight, and whether the "Zapier" menu item has a logo in the design.
