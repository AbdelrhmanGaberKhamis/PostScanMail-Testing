# [PSM-12352][Prestage] "Connect with Zapier" opens the generic zapier.com home page instead of starting the PostScan Mail connection

> **Status (2026-10-21):** Still present (not filed)

## Description
"Connect with Zapier" opens the generic zapier.com home page instead of starting the PostScan Mail connection. Found in the prestage regression of PSM-12352.

Story: PSM-12352 · Severity: Medium

## Steps To Reproduce
1. Open https://app-prestage.postscanmail.com/login and log in as abdelrhman@softxpertdev.com
2. Click SETTINGS → Integrations → "Zapier" (https://app-prestage.postscanmail.com/settings/integrations/zapier)
3. Click "Connect with Zapier"

## Expected Results
A new tab opens the PostScan Mail app / invite page on Zapier so the connection can start.

## Actual Results
The new tab opens https://zapier.com/ ("Zapier: Automate AI Workflows, Agents, and Apps").

## Attachments
- [zapier-185358-8242-r1-connect-popup-zapier-home.png](../screenshots/zapier-185358-8242-r1-connect-popup-zapier-home.png)
- [zapier-185358-8242-r1-connect-single-click.log](../screenshots/zapier-185358-8242-r1-connect-single-click.log)

## Environments
- **Environment:** Prestage (https://app-prestage.postscanmail.com, https://operator-prestage.postscanmail.com, https://manager-prestage.postscanmail.com; API https://ml-api-prestage.maillabs.com/api/v2)
- **Browser:** Chromium (Playwright, headless)
- **OS:** Windows 11
- **Date found:** 2026-10-21 (UTC)
