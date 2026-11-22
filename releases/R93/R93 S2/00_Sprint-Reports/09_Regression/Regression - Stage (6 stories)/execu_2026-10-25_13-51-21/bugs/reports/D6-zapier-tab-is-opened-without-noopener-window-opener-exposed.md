# [PSM-12352][Stage] Zapier tab is opened without noopener (window.opener exposed to zapier.com)

> **Status (2026-10-25):** Still present (not filed)

## Description
Zapier tab is opened without noopener (window.opener exposed to zapier.com). Found in the stage regression.

Story: PSM-12352 · Severity: Low

## Steps To Reproduce
1. Open https://appstage.postscanmail.com/login and log in as abdelrhman@softxpertdev.com
2. Click SETTINGS → Integrations → "Zapier" (https://appstage.postscanmail.com/settings/integrations/zapier)
3. Click "Connect with Zapier"
4. In the new tab press F12 → Console → type window.opener

## Expected Results
window.opener is null.

## Actual Results
window.opener is set.

## Attachments
- [zapier-135121-8294-r1-2-connect-zapier-newtab.png](../screenshots/zapier-135121-8294-r1-2-connect-zapier-newtab.png)

## Environments
- **Environment:** Stage (https://appstage.postscanmail.com, https://operatorstage.postscanmail.com, https://managerstage.postscanmail.com; API https://ml-api-stage.maillabs.com/api/v2)
- **Browser:** Chromium (Playwright, headless)
- **OS:** Windows 11
- **Date found:** 2026-10-25 (UTC)
