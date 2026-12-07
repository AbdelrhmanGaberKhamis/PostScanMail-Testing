---
name: prestage-env
description: "PostScanMail prestage server — URLs, API host, credentials rule, and how to get missing test accounts there"
metadata:
  node_type: memory
  type: reference
  originSessionId: 1f91554f-5dfb-4213-92ef-ce1f2cfd07be
  modified: 2026-10-21T15:54:38.963Z
---

**Prestage URLs:**
- Mailbox: https://app-prestage.postscanmail.com
- Operator: https://operator-prestage.postscanmail.com
- Manager: https://manager-prestage.postscanmail.com
- API: https://ml-api-prestage.maillabs.com/api/v2

**Setup:**
- The environment file is environments/prestage.json, with the same credentials as beta (user, 2026-10-21).
- API catalogs: integration/psm-prestage (psm-pre-*).
- Tokens: `PSM_ENV=prestage node integration/psm_tokens.js <KEY>` stores PSM_PRE_TOKEN_<KEY> in .env without printing it.

**Accounts:** on 2026-10-21 only abdelrhman@softxpertdev.com existed (account 605627, user 583118). tj@, testingmore@, support@ and guyst.victor@ were "User not found".

**User rule for missing accounts:**
- Find an old account in Manager by first or full name, or create one.
- Set its password to 12345678.
- Change its email to <same local part>@softxpertdev.com.

Writes are allowed on prestage.

Regression runs go under `executions/Regression - Prestage (5 stories)/`. See [[postscanmail-beta-env-facts]] and [[after-every-execution]].

**Prepared 2026-10-21** (prestage stores emails as bare local parts, so each was changed to @softxpertdev.com and given password 12345678):
- tj@ — customer 377 / account 22850. Owner with active sub-users.
- support@ — regular sub-user of 22850.
- testing1@softxpertdev.com — Admin sub-user of 22850. It was inactive and needs /activate-user (accept the Terms).
- guyst.victor@ — customer 596879. Suspended owner.
- anaheim-admin@ — Store 6 Operator, role "Account Owner". Only its password was reset.

testingmore@, testingmore1@ and connectwithno@ don't exist. No account is Zapier-connected.

**abdelrhman@ on prestage:**
- Account 605627, subscribed to all 3 Canadian stores (Toronto 1533, Montreal 867, Vancouver 1595).
- Identity verification APPROVED on 2026-10-22 (Manager → customers/605627/identity-verification → Persona Status = Approved; user-authorised). Canadian stores require it to Forward.
- Address book: "QA PSM12097, 1950 W Corporate Way, Anaheim CA 92801" (added 2026-10-22).

**qa.psm12097.pre1@:** account 605628, Toronto store.

**Regression report (2026-10-21):** https://claude.ai/artifact/6ph3zzTRWtXkGMpXCRv3cp
- Run folder: execu_2026-10-21_18-53-58.
- Rebuild with tools/build_regression_prestage.js, then tools/render_run_page.js.
- The scratchpad was wiped between sessions, so keep builders in tools/, never only in the scratchpad.

**User decisions on the regression (2026-10-22):**
- PSM-12361 connected-Zaps checks stay not run on prestage.
- Nothing goes to Jira for now.
- These are observations, not bugs: "Governm…" cut in the Info tab at 1024 px, and the empty own-Details page.

**D35 re-confirmed** on a Toronto shipment: the total shows "$14.14 USD", but the receipt and statement PDFs show no USD.

Role API tokens (PSM_PRE_TOKEN_* / PSM_STA_TOKEN_*, incl. SUSPENDED) are generated fresh during testing (log in as the role, take the token) — missing/expired tokens are not a setup blocker.

**2026-11-29: prestage was refreshed** — all accounts above are gone ("User not found"); customer ids now belong to other customers (605627 = Cole Hager). New test account: **qa.psm12734.pre@softxpertdev.com / 12345678** (account 608777, user 586416, alias 778632): Anaheim sub 271996 (mbx 20065, deactivated 2026-11-29 12:53:16) + Albuquerque sub 271997 (mbx 789, active); items 6426444/6426443 (Discard pending). Customer 377 (tj): password set, login username `userName_22850`; Albuquerque added (sub 271995) with user OK — user said do NOT close/deactivate 377. Operator session without passwords: Manager → Store → Remote Login (scratchpad mgr_store_rl_pre.js). Prestage = live behaviour: Manager close "All mail items … will be recycled"; customer deactivate auto-Discards; assigning to a deactivated subscription → 403 code 15. Tools: tools/psm_register_pre.js, tools/psm_bulk_upload_pre.js (upload UI differs on prestage — use pending items instead).
**Closed-account API check (2026-11-29):** qa.psm12734.pre2@ (account 608778, Anaheim only, mbx 34636) closed by Manager 15:15:32; user assigned 6 items after (6426723–6426728). Customer login → 404 "User not found"; Manager Remote Login tab lands on /login, but its `POST /users/{uid}/actions/generate-token` returns a usable customer token (capture from the Manager response — scratchpad mgr_cust_rl_pre.js). With it every write on the closed account → 403 code 15 "Unauthorized access" (same token type writes fine on an active account). Conclusion: PSM-12734 API bugs are NOT live.
**Prestage DB (2026-11-29):** phpMyAdmin via `node tools/pma_pre.js "<SQL>"` (PRE_DB_* + PRE_PMA_BASIC_* in .env, HTTP basic auth). Default schema = **psm_obsecured_db** (the "obsecured tables"); also psm_dev_db / psm_stage_db / psm_test_db. Writes work (user-requested). An UPDATE prints a phpMyAdmin "Browse mode" text as "ERROR" — verify with a SELECT. "Cannot pay" account: set `account_payment_profile.active=0` for the account. **qa.psm12734.pre3@softxpertdev.com / 12345678** (account 608779, user 586418): Anaheim monthly (sub 271999, mbx 36990) + Albuquerque annual Starter $100 (sub 272000, mbx 833, plan 15341); payment profile 255753 active=0 since 2026-11-29 15:5x.
**Automatic closure on prestage (2026-11-29):** Dev Dashboard (https://ml-api-prestage.maillabs.com/developer-dashboard, admin/1234 approved by user) → Commands → Renew Subscriptions (accountId + date) with payment profile active=0 → account Suspended (status 2) on the 1st failed renewal; closure happened only after moving that account's suspension rows in account_status_log back 30 days → system closed account 608779 at 17:00:13 (status 0, action 34), items kept status 60 (no Discard). Closed accounts: login "Account closed"/"User not found"; Manager Remote Login generate-token gives a token → every item operation 403 code 15. Evidence PDF builder: tools/build_12734_prestage_evidence.js → 04_Execution/execu_2026-11-29_prestage-live-check/.

**2026-12-03:** abdelrhman@softxpertdev.com no longer exists on prestage (user login 404, Manager search finds nothing). Account 605627 is now "Cole Hager" (acct #281885, closed). Prestage data looks re-seeded, so re-check accounts before using them.
