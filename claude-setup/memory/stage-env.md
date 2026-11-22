---
name: stage-env
description: "PostScanMail STAGE server — URLs, API host, accounts found, and the regression setup (same rules as prestage)"
metadata:
  node_type: memory
  type: reference
  originSessionId: 1f91554f-5dfb-4213-92ef-ce1f2cfd07be
  modified: 2026-10-25T10:52:15.431Z
---

**Stage URLs (user, 2026-10-25):**
- Mailbox: https://appstage.postscanmail.com
- Operator: https://operatorstage.postscanmail.com
- Manager: https://managerstage.postscanmail.com
- API: https://ml-api-stage.maillabs.com/api/v2

**Setup:**
- Environment file: environments/stage.json, with the same credentials as beta.
- API catalogs: integration/psm-stage (psm-stg-*).
- Tokens: `PSM_ENV=stage node integration/psm_tokens.js <KEY>` stores PSM_STA_TOKEN_<KEY> in .env.

**Accounts on 2026-10-25:**
- abdelrhman@softxpertdev.com exists (account 605699, user 583189).
- Operator anaheim-admin@ logs in.
- Prepared 2026-10-25: tj@ (Manager customer URL id 377, account number 22850), support@ and mollylgreene@ (regular sub-users), guyst.victor@ (suspended, 596879), and the Admin sub-user qa.stage.admin@softxpertdev.com (583193, created and activated). testingmore@, testingmore1@ and connectwithno@ do not exist. No mailbox is Zapier-connected.
- abdelrhman@: Toronto 1533 address added, identity approved, address book "QA PSM12097". The Anaheim mailbox needs USPS Form 1583 to forward.
- qa.psm12097.stg1@: account 605700, Toronto.

**Regression:**
- Specs: test/regression-stage (copied from regression-prestage, plus PSM-12484 and the shipment-unblock lessons).
- Run folder: `executions/Regression - Stage (6 stories)/`.
- 6 parallel executors.
- Report: https://claude.ai/artifact/XdeK3Fzq81qRSLmdEz4rL7 (rebuild: tools/build_regression_stage.js then tools/render_run_page.js)
- Stage API outage 2026-10-25 11:03–11:33 UTC. Mailbox UI login is gated by reCAPTCHA in headless, so use API token injection.
- No Admin sub-user existed; qa.stage.admin@ created under tj@.

Role API tokens (PSM_PRE_TOKEN_* / PSM_STA_TOKEN_*, incl. SUSPENDED) are generated fresh during testing (log in as the role, take the token) — missing/expired tokens are not a setup blocker.
Regression run folders moved (2026-11-02) to releases/R93/R93 S2/00_Sprint-Reports/09_Regression/.

**2026-11-08 (R94 S1 regression):** stage was reset again — anaheim-admin@ pw (op 188) and tj@ / support@ emails+pw re-set via Manager; Operator-role denize@softxpertdev.com (op 5425) pw 12345678; qa.stage.admin@ and abdelrhman@ no longer exist. R94 S1 deployed (91 Closed accounts at site 101). Run folder releases/R94 S1/00_Sprint-Reports/09_Regression/Regression - Stage (R94 S1)/.
