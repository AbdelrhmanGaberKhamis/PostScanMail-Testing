# [PSM-12484][Stage] Operator remote-login token can read the customer's Zapier data through the API

> **Status (2026-10-25):** Found on beta and stage (not filed)

## Description
Operator remote-login token can read the customer's Zapier data through the API. Found in the stage regression.

Story: PSM-12484 · Severity: Medium

## Steps To Reproduce
1. Open https://operatorstage.postscanmail.com/ and log in as anaheim-admin@softxpertdev.com
2. Click "Customers" → "don't touch abdelrhman" (https://operatorstage.postscanmail.com/customers/320531) → "Remote Login"
3. In the new appstage tab check SETTINGS → Integrations: only Developer API (Zapier hidden — correct)
4. In that tab press F12 → Console and run: fetch('https://ml-api-stage.maillabs.com/api/v2/accounts/605699/automation-trigger-subscriptions/summary?integration_id=1',{headers:{Authorization:'Bearer '+localStorage.getItem('auth_token'),Accept:'application/json'}}).then(r=>{console.log(r.status);return r.json()}).then(console.log)
5. Control: log in as support@softxpertdev.com (regular sub-user) and run the same call for its account → 403

## Expected Results
403 for the Operator remote session (PSM-12484 01: operators in a remote session cannot access Zapier), like the sub-user.

## Actual Results
HTTP 200 with the Zapier summary and connections list (on beta: full Zap data, emails and Zap lists). The token carries original_provider "operators", so the server can tell it apart from a Manager token ("admins").

## Attachments
- [zapier-135121-8294-r3-1-remote-settings-menu.png](../screenshots/zapier-135121-8294-r3-1-remote-settings-menu.png)
- [zapier-135121-8294-r5-2-opremote-zapier-summary.log](../screenshots/zapier-135121-8294-r5-2-opremote-zapier-summary.log)
- [zapier-135121-8294-r5-2-opremote-zapier-connections.log](../screenshots/zapier-135121-8294-r5-2-opremote-zapier-connections.log)
- [zapier-135121-8294-r5-2-subuser-zapier-summary.log](../screenshots/zapier-135121-8294-r5-2-subuser-zapier-summary.log)

## Environments
- **Environment:** Stage (https://appstage.postscanmail.com, https://operatorstage.postscanmail.com, https://managerstage.postscanmail.com; API https://ml-api-stage.maillabs.com/api/v2)
- **Browser:** Chromium (Playwright, headless)
- **OS:** Windows 11
- **Date found:** 2026-10-25 (UTC)
