Target: https://appbeta.postscanmail.com/mail/inbox
Type: Zephyr PSM-12352 — Integrations menu & Zapier screen
env: beta
Source: zephyr/PSM-12352_Integrations_Zapier_Zephyr.csv

> App facts (verified in case 1): Integrations is a group in the SETTINGS side menu (click "SETTINGS", scroll the settings menu to "Integrations" → "Developer API", "Zapier"). Zapier page: https://appbeta.postscanmail.com/settings/integrations/zapier . Mailbox login: Email + Password fields, "Log in" button.
> Known run-wide console noise, already logged as a separate bug (record it, do not raise it again): 404s on ml-api-beta …/stores/6/actions/logo|favicon, …/items/<id>/images/…, cloudfront …/v1/Zoho, and the HelpScout Beacon init failure. Any OTHER console error or failed request is a defect.
> SAFETY: do not click "Connect with Zapier" in this file. Never change roles, users or account settings.
> Figma design (story): https://www.figma.com/design/u3jJviqKhCntT2uNoNXRJg/PostScan-Mail---Mailbox-Web?node-id=9034-112265

## Scenario 22: check that the system should display the Integrations menu item with correct icon and label
1. Log in as account_owner, click SETTINGS, scroll to Integrations.
2. Verify the "Integrations" group header has an icon and the label "Integrations", aligned with "User Settings" / "Account Settings".

## Scenario 23: check that the system should display the Zapier item in the Integrations section with logo and name
1. Verify the "Zapier" link under Integrations is visible, readable and clickable.

## Scenario 24: check that the system should display the Zapier initial state UI elements correctly
1. Open the Zapier page. Verify the header, Zapier logo, title, description and "Connect with Zapier" button are visible, aligned and not overlapping.

## Scenario 25: check that the system should highlight the Integrations menu item as active on the Zapier page
1. On the Zapier page, move the mouse away (avoid hover), then verify the "Zapier" item (and/or the Integrations group) is highlighted as active in the settings menu and no other item is highlighted.

## Scenario 26: check that the system should show hover and pointer states on the "Connect with Zapier" button
1. Hover "Connect with Zapier"; verify cursor:pointer and a hover style change (compare computed styles before and after).

## Scenario 27: check that the system should display correct English text on the Integrations and Zapier pages
1. Capture all visible text in the Integrations section and on the Zapier page; check spelling and grammar, and that the button reads "Connect with Zapier".

## Scenario F1: check that the system should display the Zapier initial state page matching the Figma design
1. Open the Zapier page at a desktop viewport.
2. ui-check: figma 9034:112265 — mode: reference — viewport: desktop

## Scenario F2: check that the system should display the Integrations section matching the Figma design
1. With the settings menu scrolled so the Integrations group is visible, compare the Integrations menu group against the same Figma frame.
2. ui-check: figma 9034:112265 — mode: reference — viewport: desktop
