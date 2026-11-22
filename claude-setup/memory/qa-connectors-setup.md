---
name: qa-connectors-setup
description: User's choices for Postman (full use, main collection 'API Documentation - All Endpoints', plan-then-write updates) and DB integration (SQL Server, read-only beta only)
metadata:
  type: project
---

Decided 2026-11-02:
- Postman: FULL use alongside AgenTeX (API tests, performance, monitors). MCP authorized (team PSM, user id 37685988). MAIN collection = 'API Documentation - All Endpoints' (uid 37685988-1b3bb575-53f5-46a5-91fd-77fbfb7254b7) in 'My Workspace' (13d4c7a4-4a20-430d-8d57-0976ed199650); ~70 older per-feature collections live there too (reference only). When a story adds/changes endpoints: capture them from the app's network calls/JS bundle, show the plan (method, URL, body, auth, tests) -> user OK -> write a NEW collection per story named '<KEY> - <Jira summary>' in My Workspace (user's choice 2026-11-02, e.g. PSM-12419 uid 37685988-09990785-7225-4eb3-8441-a344dba853ad), not a folder in the main collection. Do NOT build from Swagger.
- DB (verified 2026-11-02): PSM beta DB is MySQL 8.4 on AWS RDS (psm-beta...us-east-1.rds.amazonaws.com), db psm_beta_db (268 tables), user beta_read_usr = SELECT-only (writes denied). NOT SQL Server, so AgenTeX db: steps/sqlcmd cannot be used. Read-only queries work by POSTing route=/sql (parse only the table_results table; per-row output since pma truncates long text at 50 chars; use table_schema='psm_beta_db' explicitly). Port 3306 is NOT reachable from this PC; the only channel is phpMyAdmin at https://appbeta.postscanmail.com/pmbetaapp/ (login + POST route=/sql works). Creds in .env: DB_ENGINE/DB_SERVER/DB_PORT/DB_NAME/DB_USER/DB_PASSWORD/DB_PMA_URL. DB test cases still only when explicitly requested; beta only.

**Why:** user flagged Postman and DB were missing from the QA-cycle connector setup.
**How to apply:** include Postman + DB (beta) in health checks and cycle prompts; never run DB checks on prestage/stage. Related: [[always-test-api]], [[prestage-env]], [[stage-env]].
