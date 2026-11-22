# [PSM-12352][Stage] "Connect with Zapier" opens the generic zapier.com home page

> **Status (2026-10-25):** Still present (not filed)

## Description
"Connect with Zapier" opens the generic zapier.com home page. Found in the stage regression.

Story: PSM-12352 · Severity: Medium

## Steps To Reproduce
1. Open https://appstage.postscanmail.com/login and log in as abdelrhman@softxpertdev.com
2. Click SETTINGS → Integrations → "Zapier" (https://appstage.postscanmail.com/settings/integrations/zapier)
3. Click "Connect with Zapier"

## Expected Results
The PostScan Mail app / invite page on Zapier opens.

## Actual Results
A new tab opens https://zapier.com/ (window.open("https://zapier.com","_blank")).

## Attachments
- [zapier-135121-8294-r1-2-connect-zapier-newtab.png](../screenshots/zapier-135121-8294-r1-2-connect-zapier-newtab.png)

## Environments
- **Environment:** Stage (https://appstage.postscanmail.com, https://operatorstage.postscanmail.com, https://managerstage.postscanmail.com; API https://ml-api-stage.maillabs.com/api/v2)
- **Browser:** Chromium (Playwright, headless)
- **OS:** Windows 11
- **Date found:** 2026-10-25 (UTC)
