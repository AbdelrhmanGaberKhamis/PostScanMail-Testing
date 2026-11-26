---
name: automation-phase-decisions
description: "Automation phase (qa-test-cycle 6-8) decisions — Playwright TS + POM in automation/, pilot PSM-12707, CI at M5"
metadata:
  node_type: memory
  type: project
  originSessionId: 4e8ee29a-d5c2-4181-8287-080437db4c12
  modified: 2026-11-23T15:57:12.527Z
---

Decided 2026-11-23 for the automation phase:
- Playwright Test + **TypeScript**, Page Object Model (pages/ + components/, no assertions in page objects, specs assert), API-based sign-in per role → storageState, API-seeded data factories, ENV=beta|stage|prestage.
- Code lives in **`automation/` inside this repo** (synced by sync.ps1); per-story outputs in story folder `06_Automation/`.
- Spec title = Zephyr key + exact TC name; one test.step per CSV step; tags @PSM-xxxx @ui/@api @smoke/@regression; known bugs via test.fail + bug key.
- Milestones: M1 skeleton+auth+smoke → M2 components/API clients/factories → M3 **pilot PSM-12707** → M4 Zephyr results + gen_spec.js → M5 regression + **GitHub Actions CI** → M6 flaky/locator healing.

**Status:** M1 done 2026-11-23 — 13 smoke tests (operator/mailbox/manager/api) pass 3/3 on beta. Facts: all 3 portals keep the session in localStorage `auth_token` + `auth_token_date` (API token injection works); Manager "/" doesn't redirect an injected session → use /dashboard/stores-list; Operator Mail sub-tabs and Mailbox folders sit outside the banner and carry counters ("Requests 4599", "Inbox 68"); TypeScript 6 needs module preserve + moduleResolution bundler, no baseUrl. M2 done 2026-11-23 — DataGrid/Pagination/ConfirmDialog/Toast components, ClosedAccountsReportPage, Operator/User/Manager API endpoints, MailItemFactory (API upload `item_type` + `cover_images[]` → pending → lock + complete-assign); 19 tests stable 3/3 with 2 workers. Facts: Operator grid reloads animate (two row blocks briefly) → DataGrid.waitForStable(); report query slow on beta → REPORT_TIMEOUT 120 s, workers 2 on beta; factory test mail goes to mailbox_user mailbox 32924 (alias 'Abdelrhman', 780007). Toast container not pinned yet (pin on first real Discard). Next: M3 = PSM-12707 pilot.

**Why:** user wants the best workflow with POM; pilot validates the framework on a story with complete cases JSON, API catalogs and execution results.
**How to apply:** follow these choices when building automation; don't re-ask them. Related: [[always-test-api]], [[zephyr-cycle-per-story]].
