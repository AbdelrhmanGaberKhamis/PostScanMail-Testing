# [PSM-12352][Prestage] Zapier tab is opened without noopener (window.opener exposed to zapier.com)

> **Status (2026-10-21):** Still present (not filed)

## Description
Zapier tab is opened without noopener (window.opener exposed to zapier.com). Found in the prestage regression of PSM-12352.

Story: PSM-12352 · Severity: Low

## Steps To Reproduce
1. Open https://app-prestage.postscanmail.com/login and log in as abdelrhman@softxpertdev.com
2. Click SETTINGS → Integrations → "Zapier" (https://app-prestage.postscanmail.com/settings/integrations/zapier)
3. Click "Connect with Zapier"
4. In the new tab open DevTools (F12) → Console and type window.opener

## Expected Results
window.opener is null (opened with noopener/noreferrer).

## Actual Results
window.opener is present (button uses JS window.open without noopener).

## Attachments
- [zapier-185358-8242-r1-connect-popup-zapier-home.png](../screenshots/zapier-185358-8242-r1-connect-popup-zapier-home.png)
- [zapier-185358-8242-r1-connect-single-click.log](../screenshots/zapier-185358-8242-r1-connect-single-click.log)

## Environments
- **Environment:** Prestage (https://app-prestage.postscanmail.com, https://operator-prestage.postscanmail.com, https://manager-prestage.postscanmail.com; API https://ml-api-prestage.maillabs.com/api/v2)
- **Browser:** Chromium (Playwright, headless)
- **OS:** Windows 11
- **Date found:** 2026-10-21 (UTC)
