# [PSM-12352][Stage] Double-clicking "Connect with Zapier" opens several Zapier tabs

> **Status (2026-10-25):** Still present (not filed)

## Description
Double-clicking "Connect with Zapier" opens several Zapier tabs. Found in the stage regression.

Story: PSM-12352 · Severity: Low

## Steps To Reproduce
1. Open https://appstage.postscanmail.com/login and log in as abdelrhman@softxpertdev.com
2. Click SETTINGS → Integrations → "Zapier" (https://appstage.postscanmail.com/settings/integrations/zapier)
3. Double-click "Connect with Zapier"

## Expected Results
One tab opens.

## Actual Results
Two zapier.com tabs open.

## Attachments
- [zapier-135121-8294-r1-2-zapier-page-after-dblclick.png](../screenshots/zapier-135121-8294-r1-2-zapier-page-after-dblclick.png)
- [zapier-135121-8294-r1-2-doubleclick-tabs.log](../screenshots/zapier-135121-8294-r1-2-doubleclick-tabs.log)

## Environments
- **Environment:** Stage (https://appstage.postscanmail.com, https://operatorstage.postscanmail.com, https://managerstage.postscanmail.com; API https://ml-api-stage.maillabs.com/api/v2)
- **Browser:** Chromium (Playwright, headless)
- **OS:** Windows 11
- **Date found:** 2026-10-25 (UTC)
