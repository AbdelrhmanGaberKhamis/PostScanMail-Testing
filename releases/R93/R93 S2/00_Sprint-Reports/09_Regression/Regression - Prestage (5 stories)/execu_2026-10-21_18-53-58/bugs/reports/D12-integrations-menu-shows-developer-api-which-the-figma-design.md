# [PSM-12352][Prestage] Integrations menu shows "Developer API", which the Figma design does not include

> **Status (2026-10-21):** Still present (not filed)

## Description
Integrations menu shows "Developer API", which the Figma design does not include. Found in the prestage regression of PSM-12352.

Story: PSM-12352 · Severity: Low

## Steps To Reproduce
1. Open https://app-prestage.postscanmail.com/login and log in as abdelrhman@softxpertdev.com
2. Click SETTINGS and scroll the left menu to "Integrations"

## Expected Results
Integrations contains Zapier only (Figma).

## Actual Results
Integrations shows "Developer API" and "Zapier" (also in Manager and Operator remote sessions).

## Attachments
- [zapier-185358-8242-r1-settings-integrations-menu.png](../screenshots/zapier-185358-8242-r1-settings-integrations-menu.png)
- [zapier-185358-8242-r3-operator-remote-settings-menu.png](../screenshots/zapier-185358-8242-r3-operator-remote-settings-menu.png)

## Environments
- **Environment:** Prestage (https://app-prestage.postscanmail.com, https://operator-prestage.postscanmail.com, https://manager-prestage.postscanmail.com; API https://ml-api-prestage.maillabs.com/api/v2)
- **Browser:** Chromium (Playwright, headless)
- **OS:** Windows 11
- **Date found:** 2026-10-21 (UTC)
