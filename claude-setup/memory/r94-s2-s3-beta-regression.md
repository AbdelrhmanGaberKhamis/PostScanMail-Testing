---
name: r94-s2-s3-beta-regression
description: "R94 S2+S3 regression on Beta (started 2026-12-02) — scope/depth decisions, suite files, account and dashboard rules, no Zephyr cycle"
metadata:
  node_type: memory
  type: project
  originSessionId: 1d32686e-07c2-4f97-8589-a98f0a0f4afe
  modified: 2026-12-03T12:06:52.837Z
---

Tester decisions 2026-12-02 for the R94 S2 + R94 S3 regression on **Beta**:
- **Scope:** only the tester's own Done stories (S2 12534, 12552, 12707, 12725, 12734; S3 12561, 12773, 12791). Mona's stories count only as changed areas. 12821 was In Progress, so it is excluded.
- **Depth:** Smoke (49 core) + Defect Regression (14 Done sprint bugs incl. 12808/12809 by-design checks + 3 carried from R94 S1) + High = **213 cases**. The suite was approved as is, without adding the 12419 assign smoke.
- **Destructive steps:** only on NEW accounts `qa.r94reg.*@softxpertdev.com`, created in Manager without billing.
- **Renew Storage:** approved for this run, only accountId-scoped on the regression's own QA accounts. Never for all accounts.
- **No Zephyr cycle:** results go only in the online run report.
- **Files:** `releases/R94/R94 S3/00_Sprint-Reports/09_Regression/`, with R94-S2-S3_Regression-Suite_Beta.xlsx, R94-S2-S3_Selected-Cases_Beta.md, regression-catalog.json (merged with the R94 S1 catalog) and the suite input JSON. Builder: `tools/build_regression_r94s23.py`.

**Why:** the tester answered the scope questions at the start of the run.
**How to apply:** keep these rules when resuming the run on another device. Related: [[dev-dashboard-commands-need-approval]], [[no-team-accounts]], [[faster-execution]].

**Run (2026-12-02):**
- Run folder: `…/09_Regression/Regression - Beta (R94 S2+S3)/execu_2026-12-02_16-12-41`. Specs: `test/regression-r94s23-beta/` (generator tools/build_r94reg_specs.js + r94reg_specs_def.js / def2.js).
- Data: tools/r94reg_prep.js plus data/prep-plan.json and data/accounts.json. Accounts are created via the Manager API (tools/psm_mgr_api.js, POST /stores/{id}/accounts, PUT /users/{id} password), because beta signup returns 500.
- Results: data/results.json. Builder: tools/build_regression_r94s23_beta.js, then tools/render_run_page.js (prepend <!DOCTYPE html>).
- Online report: https://claude.ai/artifact/4KRqKpAkbokytysVpkyL4C (slug 1ade1b9a-c129-4ca1-a8ae-ce6f07ea9735).
- Blocker B1: beta AI summaries fail with "Invalid Claude API key" (since 11-18), which blocks the PSM-12552 summary cases.

**Stopped 2026-12-03 ~10:35 UTC (the tester said "stop here").**
- Recorded: 43 pass, 0 fail, 24 blocked, 2 questions (data/results.json).
- Killed mid-run with no results recorded: r01, r04, r18, r05, r06, r09. Their accounts are partly changed: m1/c1/c2 Discard was in progress, r1 had a Discard, p1–p3 were deactivated/closed, u1/u2 had covered items.
- Never started: r07, r08, r10, r11, r17, r19, r20.
- Open questions to raise: B1 (Claude key), B2 (no request-mode store), Q1 (12552 TC-10), Q2 (12534 TC-41). ta1 (qa.psm12534.a1@, 814095) was closed by mistake — offer a Manager reopen.
- To resume: check each account's state and the session evidence first.

**Resumed 2026-12-03 (PC "Lenovo"), tester decisions:**
- Stopped sessions r01/r04/r05/r06/r09/r18: reuse the accounts that are still clean and create fresh qa.r94reg.* accounts only where the state is dirty. The old session folders (…-161241-7d17) ARE synced, under the run's browser-sessions/. Fresh accounts are qa.r94reg.<key>b@ (accounts 833658–833670); the old records are kept in accounts.json as <key>_old. New sessions end in -131935-c5d7.
- Run everything left in parallel: the stopped six plus r07, r08, r10, r11, r17, r19 and r20 (r20 spec generated first).
- Q2 (12534 TC-41) → accepted as Pass (session expiry = token invalid on the server).
- 12-03 ~14:00 Cairo: r01, r04, r06 and r09 are done and recorded (tools/r94reg_record.js <rows.json>). r05, r07, r08, r10, r11 and r18 were running when the 5-hour usage limit hit (it resets 17:20 Cairo); r07 was stopped early. Not started: r17, r19, r20. Open end-of-run items: Q1, Q4 (code 9501 vs 9499), Q5 (silent 200 on trashed before-items), B3 (TC-28 needs a Suspended account, i.e. a Renew Subscriptions OK).
- Q1 (12552 TC-10, no Discard/Shred push or email on beta) → the tester wants a report with reproduce steps to investigate it themselves; it is not a bug and not a pass yet.

**Prestage pass (started 2026-12-07; tester decisions):**
- Scope: Smoke + Defect Regression only, 66 cases. Beta stays the full run.
- Accounts: fresh `qa.r94pre.*` accounts, created via the prestage Manager API (`MGR_URL=https://manager-prestage.postscanmail.com API=https://ml-api-prestage.maillabs.com/api/v2`), plus existing ones where they fit. Data is in `09_Regression/data-prestage/`.
- Renew Storage: approved only per account, for the run's own accounts.
- Prestage DB passwords are obfuscated, so operator logins fail with 500. Fix them through the Manager UI with tools/psm_mgr_oppw_pre.js <store> <opId…>. Done 12-07 for 188 anaheim-admin, 5425 denize, 3724 albuquerque, 4518 atlanta and 5886 abdelrahman.gaber (DEMO). A direct DB UPDATE of operator.password was denied by the permission classifier, so don't use it.
- Prestage setting values are obfuscated too: store 6's operator_can_close setting = "Zoho".
- AI summaries work on prestage.
- tools/psm_bulk_upload.js takes PSM_API + OP_URL env.
- Prestage run folder: `09_Regression/Regression - Prestage (R94 S2+S3)/execu_2026-12-07_11-58-11`.
  - Specs: test/regression-r94s23-prestage/ (p1–p8, generated by `tools/r94reg_specs_pre_def.js`; prestage rules in tools/r94reg_rules_prestage.md).
  - Results: data-prestage/results.json. Builder: tools/build_regression_r94s23_prestage.js.
  - p7 (S3 stories) is running and owns the store-6 settings. PSM-12773 TC-13 is run by the orchestrator after p7.
- Prestage online report: https://claude.ai/artifact/VZaePQtY3JLxwxxoyHJK49 (slug e74c6ad6-9941-449f-a32b-86af3da3ade6). PSM-12773 TC-13 on prestage was run at store 920 (store 6 is Random there): new customer qa.r94pre.n1@ got 972.
