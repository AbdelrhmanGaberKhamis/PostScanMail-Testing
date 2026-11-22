# [PSM-12352][Prestage] Double-clicking "Connect with Zapier" opens several Zapier tabs

> **Status (2026-10-21):** Still present (not filed)

## Description
Double-clicking "Connect with Zapier" opens several Zapier tabs. Found in the prestage regression of PSM-12352.

Story: PSM-12352 · Severity: Low

## Steps To Reproduce
1. Open https://app-prestage.postscanmail.com/login and log in as abdelrhman@softxpertdev.com
2. Click SETTINGS → Integrations → "Zapier" (https://app-prestage.postscanmail.com/settings/integrations/zapier)
3. Double-click "Connect with Zapier"

## Expected Results
One tab opens (button debounced/disabled while opening).

## Actual Results
Two new https://zapier.com/ tabs open.

## Attachments
- [zapier-185358-8242-r1-after-double-click.png](../screenshots/zapier-185358-8242-r1-after-double-click.png)
- [zapier-185358-8242-r1-connect-double-click.log](../screenshots/zapier-185358-8242-r1-connect-double-click.log)

## Environments
- **Environment:** Prestage (https://app-prestage.postscanmail.com, https://operator-prestage.postscanmail.com, https://manager-prestage.postscanmail.com; API https://ml-api-prestage.maillabs.com/api/v2)
- **Browser:** Chromium (Playwright, headless)
- **OS:** Windows 11
- **Date found:** 2026-10-21 (UTC)
