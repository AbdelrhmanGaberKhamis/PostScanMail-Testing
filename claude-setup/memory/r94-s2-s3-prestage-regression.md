---
name: r94-s2-s3-prestage-regression
description: R94 S2+S3 regression on Prestage (started 2026-12-06) — scope/depth/account decisions
metadata:
  node_type: memory
  type: project
  originSessionId: 05a512d2-aec4-450d-aa74-e476a33ff3e7
  modified: 2026-12-06T20:24:40.651Z
---

Tester decisions 2026-12-06 for the R94 S2+S3 regression on **Prestage**:
- **Scope:** same 8 own Done stories as Beta (S2 12534, 12552, 12707, 12725, 12734; S3 12561, 12773, 12791). PSM-12821 (In Testing) excluded.
- **Depth:** Smoke + Defect Regression only (~66 cases), no High tier.
- **Accounts:** both — reuse existing qa.psm12734.pre* (608777/608778/608779) where still valid, create fresh qa.r94pre.*@softxpertdev.com via Manager prestage (no billing, pw 12345678) where needed. Never close/deactivate customer 377 (tj@).
- **Beta run:** left as is (unfinished); prestage only now.
- Prestage has the sprint code (12773 next-mailbox-number returns 401, not 404, on 12-06).

**Why:** tester answered at the start. **How to apply:** keep when resuming on another device. Related: [[r94-s2-s3-beta-regression]], [[prestage-env]], [[faster-execution]].

**12-06 blocker + decisions:** prestage re-seeded 12-04; operator login 500 code 10 for every existing operator (188 anaheim-admin, 5425 denize), Manager operators/{id}/generate-token → 404 "Operator not found". Tester chose **Mailbox-only first** (12725, 12734, 12552, 12561 on new customers); Operator cases Blocked until login works. Customers: **both** new qa.r94pre.* AND seeded customers (Remote Login / pw reset) allowed. Helpers: tools/psm_op.js + psm12734_data.js accept PSM_API env; psm_mgr_api.js with MGR_URL/API env works on prestage.
**12-06 later:** customer login is broken too (userName_316617 → 500 code 10, uuid f2ae5d00-f1b5-11f1-a4b9-e5af78bfc355); Manager prestage API answers "Route not found" for PUT /users/{id}, PUT /operators/{id}, GET /accounts/{id} (all work on beta) → prestage API looks like a different/partial build. Run is fully blocked; nothing executed. No customer on prestage has items assigned after a deactivation (needs an operator); candidates with a deactivated sub that still holds older items and has another active sub: account 453745 (user 430068, userName_316617, sub 138223, site 721, 203 items, 4 active subs).
**12-06 decision:** tester chose "Pause prestage, finish Beta". Beta resume #2 dispatched 12-06 (sessions *-061206-e3a1 under the Beta run's browser-sessions): r05, r07, r08, r10, r11, r17, r18, r19, r20. Record with tools/r94reg_record.js, then rebuild the report (same artifact 4KRqKpAkbokytysVpkyL4C).
**12-06 ~20:53 UTC: beta API ml-api-beta.maillabs.com unreachable (timeouts, HTTP 000).** Recorded so far in resume #2: r18, r05, r10. r17 not recorded (blocked by outage; x1 Anaheim sub 472977 already unsubscribed 20:51:22 — don't repeat; pending items uploaded at site 101) → re-run r17 when beta is back. New questions Q6–Q11 in results.json.
r20 also cut by the outage (not recorded): b1 (820535) Anaheim sub 472980 deactivated 20:51:12 — don't repeat; re-run only needs 2 covered items assigned (ops above barcode 860687 at site 101, user 814701 alias 839906) then the 6 R-lines.
r08 also cut by the outage (not recorded): s4/s6 untouched; s5 TC-03 setup intact (item 6197823 assigned while deactivated, no storage rows) — re-run needs only accountId-scoped Renew Storage. ABQ barcodes 116995–7 collide with 2016 items → use item ids 6190081/2/3.
r07: 7 recorded; TC-21/47/25/09/46 + DR-12635 need re-run (s2/s3 untouched).
r19 cut by outage (not recorded): q4 (Anaheim sub 472949) deactivated 20:52:05 with 3 pending auto Discards (ops 20857097–99) — resume at 'complete one Discard'; q5 untouched. ABQ items = ids 6190076/6190077 (barcodes collide).
r11 cut by outage (not recorded): w1 Anaheim sub 472971 operator-closed 20:51:31 (fallback; customer deactivate 404 code 58 no payment profile); Auto Scan ON + junk toggle clicked on w1 → turn off in cleanup; w2/w3 untouched. Stage API answered during the beta outage.
**Tester decisions 12-06 ~21:25:** auto re-run waiting specs when beta API returns; **422 code 9501 accepted** (= Pass) for PSM-12734 restricted ops; **TC-69 whole-request 422 rejection accepted** (Pass); **add 4111 test card to w1/w2/w3** (PSM-12734 DATA accounts only) for customer deactivate/resubscribe flows.
- **Tester decision (2026-12-07):** continue on PRESTAGE ONLY; the Beta leftovers stay not run.
- **12-07 ~12:53 UTC: prestage run complete.** 50 pass / 8 fail (all D77) / 7 blocked / 1 question of 66. D77 (High, draft, not filed) = 403 code 123 instead of 422 on covered items (6 operations; prestage lacks the beta fix). Blockers: B1 Claude key (12552 ×3), B2 no request-mode store (12534 TC-12/14), B4 AI matching (DR-12762), TC-45 resubscribe needs payment. Report republished.
- **12-07 tester answers:** D77 → retest with the store-6 'Require USPS Form 1583' option UNCHECKED. TC-01 toast → the tester updated instore_extra_settings, so retest. AI blockers (B1/B4) stay Blocked and get reported.
- **12-07 13:10 retest:** D77 WITHDRAWN (option unchecked → 422 9501) and TC-01 passes. Final (after TC-45 retest 13:32): 60 pass / 0 fail / 6 blocked / 0 questions of 66 (blocked: 12552 ×3 + DR-12762 = AI key, 12534 TC-12/14 = no request-mode store).
