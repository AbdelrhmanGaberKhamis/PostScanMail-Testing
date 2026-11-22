---
name: psm-qa-cycle-rebuild
description: The PSM QA-cycle setup (playbook + qa-test-cycle) is being rebuilt on this PC from scratch; what exists and what is still missing
metadata:
  node_type: memory
  type: project
  originSessionId: 95f069d6-95fb-426f-b052-923bd4b36c61
  modified: 2026-11-18T11:01:11.625Z
---

On 2026-11-18 the user started rebuilding the PSM QA cycle on this PC. The original setup was on another PC they can't reach, so files the playbook mentions had to be recreated, not copied.

QA files are now saved per story under `releases/<Release N>/<Release N> - Sprint <M>/<key> - <name>/`, with phase subfolders (see CLAUDE.md). The `zephyr/` folder was removed. Release 94 Sprint 2 folders for its 10 stories were created on 2026-11-18. Jira fix versions are out of date ("Release 83"), so the release number comes from the sprint name (R94 S2).

Built and working (2026-11-18): the merged skill in `.claude/skills/qa-test-cycle/` (with `psm-playbook.md` and `psm-bug-template.md`); `tools/build_psm_csv.js` (9th column = Coverage); `tools/zephyr.js` (Zephyr Scale, no token yet); `tools/pma_query.js` (read-only SELECTs on psm_beta_db through phpMyAdmin); `environments/beta.json`; `integration/psm_tokens.js` (all beta roles verified); Playwright, Python 3.12 and openpyxl.

Beta facts learned:
- **Login APIs:** customers `/users/actions/auth` {username,password}; operators `/operators/actions/auth` {email,password}; admins `/admins/actions/auth` {username,password}.
- **account_status codes:** 1 Active, 2 Suspended, 0 Closed (users deleted, login → 404 "User not found"), -1 Invited (can log in). No Payment Issue code exists on beta.
- **subscription_status codes:** 1 Active, 2 Suspended, 0 Closed, 4 Transferred, 5 Deactivated, 6 Unsubscribed.
- **"notelig" role:** an Invited (-1) account. I created qa.invited.beta@softxpertdev.com (account 814118) in Manager with no billing on 2026-11-18. Closed has its own role that expects login to fail. The suspended role uses guyst.victor@softxpertdev.com (account 596879).
- **Figma:** file key u3jJviqKhCntT2uNoNXRJg ("PostScan Mail - Mailbox Web") is in config/project.json, and the token works.
- **Test accounts:** use `@softxpertdev.com` emails; the rest of the beta DB looks like real customer data.
- **Shared password `12345678`:** all Store 6 operators except helmy@softxpertdev.com (set via Manager on 2026-11-18), plus the chosen customer roles.

User decisions: Zephyr **Scale**. Exclude accounts with "team" in their name. Customer passwords are set to 12345678 from the Manager profile when needed. Any store is fine.

- **Operator emails can repeat across stores:** `helmy@softxpertdev.com` has active operator records on stores 6, 522 and 1487, and login uses record 2927 (Store 522). When an operator login fails after a password reset, find every record with `node tools/pma_query.js "SELECT id, service_site_id, deleted_at FROM operator WHERE email=..."`, then map `service_site_id` to a store through `instore.main_service_site_id`. All three helmy records now use the shared password (2026-11-18).

Still open: `ZEPHYR_TOKEN`, and the prestage and stage environments (the user deferred these on 2026-11-18).

**Why:** Without this note, a later session might assume the playbook's tools already exist, or look for the other PC's files.
**How to apply:** Before running a playbook stage, check that its pieces exist here. Build what's missing; don't assume.

Related: [[psm-knowledge-base]], [[check-kb-before-psm-analysis]]
