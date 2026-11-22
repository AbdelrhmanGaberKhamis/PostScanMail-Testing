Target: https://appbeta.postscanmail.com/mail/inbox
Type: Zephyr PSM-12352 — Integrations menu & Zapier screen
env: beta
Source: zephyr/PSM-12352_Integrations_Zapier_Zephyr.csv

> App facts (verified in case 1): Integrations is a group in the SETTINGS side menu (click "SETTINGS", scroll the settings menu to "Integrations" → "Developer API", "Zapier"). Zapier page: https://appbeta.postscanmail.com/settings/integrations/zapier . Mailbox login: Email + Password fields, "Log in" button.
> Known run-wide console noise, already logged as a separate bug (record it, do not raise it again): 404s on ml-api-beta …/stores/6/actions/logo|favicon, …/items/<id>/images/…, cloudfront …/v1/Zoho, and the HelpScout Beacon init failure. Any OTHER console error or failed request is a defect.
> SAFETY: on the Zapier website only reach the page — never sign in to Zapier, never authorize, never create a Zap. Never change roles, users or account settings.
> Overflow check: horizontal scroll exists when document.documentElement.scrollWidth > window.innerWidth.

## Scenario 28: check that the system should display the Zapier page responsively on common desktop resolutions
1. Log in as account_owner and open the Zapier page.
2. For viewports 1920x1080, 1366x768 and 1280x720: screenshot each and verify no overlap, clipping or horizontal scroll.

## Scenario 29: check that the system should display the Zapier page responsively on tablet resolution
1. Set the viewport to 768x1024, then 1024x768; verify the layout adapts and "Connect with Zapier" is visible and clickable (do not click it).

## Scenario 30: check that the system should keep the Zapier page usable at 200% browser zoom
1. Emulate 200% zoom (viewport 640x360, the CSS-pixel equivalent of 1280x720 at 200%); verify content reflows and the button stays reachable.

## Scenario 31: check that user should access Integrations from the mobile navigation menu
1. Set a mobile viewport of 390x844 (iPhone 13) and reload.
2. Open the mobile navigation (hamburger), go to Settings, and find Integrations → Zapier.
3. Verify Integrations is reachable and displayed in the mobile layout.

## Scenario 32: check that the system should display the Zapier page correctly in mobile view
1. At 375x667 and 360x800, open the Zapier page; verify the logo, title, description and button fit with no horizontal scroll or overlap.

## Scenario 33: check that user should be redirected to Zapier when tapping "Connect with Zapier" in mobile view
1. At 390x844, tap "Connect with Zapier"; verify a zapier.com page is reached. Do NOT sign in.

## Scenario 34: check that the system should display the Zapier page correctly in mobile landscape orientation
1. At 844x390, open the Zapier page; verify the content fits and the button is reachable.
