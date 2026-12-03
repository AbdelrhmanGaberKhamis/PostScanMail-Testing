Target: https://operatorbeta.postscanmail.com/
Type: R94 regression — Operator defect regression: PSM-12761, PSM-12762, PSM-12603, PSM-12630, D37
env: beta

# Regression run rules (R94 S2 + R94 S3 regression on BETA, 2026-12-02)
- This is a REGRESSION re-run of already-tested stories. Run ONLY the R-lines listed under "Cases to run", in the listed order. Every other TC in the reference files below is OUT OF SCOPE — skip it.
- For each R-line, the procedure is the matching TC section in the story spec files (reference below) and the full steps / expected results in the story's cases JSON. When a section names accounts, items, barcodes or mailbox numbers from the original run, REPLACE them with the DATA block of this file. Original data (qa.psm12534.* etc.) is used only where the DATA block says so.
- Business rules that CHANGED after the story runs (they override the reference files):
  - PSM-12734 (tester 2026-11-26): on a closed/deactivated/unsubscribed store subscription, Move to folder, Star (favorite), Download and Email as PDF are ALLOWED (UI + API) on items assigned before AND after the deactivation; every other operation is restricted for both. The old K1 (403 code 123 consent) is FIXED: the API now rejects a restricted operation with **422 code 9499** (PSM-12810, 12813–12819, 12834 retested fixed 2026-12-01/02). Transfer of a covered item shows the subscription restriction, not "no active mailboxes".
  - PSM-12707: an operator-closed or Manager-closed subscription keeps its items with NO Discard requests (PSM-12534); a customer unsubscribe/close creates automatic Discard - Pending requests.
- Data you may change: ONLY the accounts in your DATA block (destructive steps approved by the tester for them). Never touch other accounts, team accounts (mona/nada/Rafik/Amr/Mostafa or containing "team"), or another executor's accounts. Never create accounts, never pay.
- Developer dashboard: logs only (Queued Events, Email, Automation Triggers). NEVER run any command (Renew Storage etc.) unless your DATA block explicitly allows a specific command for a specific accountId.
- Beta is slow (page loads up to 60–150 s, occasional 500 on /login): wait; ONE retry = infra. Close the 2FA recommendation (Cancel) and "Share Your Feedback" (X) popups.
- Every console error / failed network call is a defect except known noise (404 on item images / store logo / favicon, Zoho, HelpScout Beacon, WebSocket on logout, "Route not found" on /operators/actions/me). Screenshot every case (pass and fail). For every failure record the request, the HTTP status + body, errors[].uuid and the UTC time.
- Verdict per R-line: PASS / FAIL (defect, with evidence) / BLOCKED (reason) / QUESTION (expected looks wrong vs the rules — give what you observed). Return a table: R-id | Zephyr key | verdict | one-line evidence (ids, values, times).
- API helper (never prints tokens): `MSYS_NO_PATHCONV=1 node tools/psm_op.js <operatorEmail | user:<customerEmail>> <METHOD> "<path>" ['<json>'] > "<SESSION_DIR>/logs/<name>.log"` (base https://ml-api-beta.maillabs.com/api/v2). Read-only DB: `MSYS_NO_PATHCONV=1 node tools/pma.js "SELECT …"` (SELECT only). Passwords: environments/beta.json defaults.password (all qa.r94reg.* accounts use it).

## Cases to run (5)
- R-DR-PSM-12761 (DR-PSM-12761) — [Operator][Functional] check that operator should see the mailbox number (not "null"/blank) for recipients of deactivated or unsubscribed subscriptions in the assign toast and Upload By Customer (PSM-12761)
- R-DR-PSM-12762 (DR-PSM-12762) — [Operator][Functional] check that the system should AI-suggest the recipient of a deactivated or unsubscribed subscription on an Active account after Bulk Upload (PSM-12762)
- R-DR-PSM-12603 (DR-PSM-12603) — [Operator][Functional] check that the system should not dispatch a push notification or send a New Mail email when mail is assigned to a Closed account (PSM-12603)
- R-DR-PSM-12630 (DR-PSM-12630) — [Operator][UI] check that the 0 in "New Items After Closing" should use the system grey like Figma (PSM-12630)
- R-DR-D37 (DR-D37) — [Operator][Mobile view] check that the Assign Mail recipient dropdown should show the Closed label and the full mailbox number at 390 px (D37)

## DATA (fresh accounts created 2026-12-02 for this regression; Active, 1583 accepted at Anaheim; password = defaults.password)
- **x1** = qa.r94reg.x1@softxpertdev.com — "QA R94X1", account 820533 (#307439), user 814699. Anaheim mbx 41 (sub 472977, site 101, alias 839904); Albuquerque mbx 482 (sub 472978, site 1022, alias 839904). Items (item id/barcode): ANA: 6190062/860670 · ABQ: 6190096/117006
- x1: customer UNSUBSCRIBES x1's Anaheim address first (Active account, store-6 subscription status 6).
- DR-PSM-12761: Assign Mail → Pending → assign one of YOUR uploaded pending items to x1 (search its Anaheim mailbox) → toast must read "Mail assigned to QA R94X1 - <mailbox>." (not "null"); Upload New Mail → Upload By Customer → search x1's name and mailbox → the Mailbox column shows the number (not blank).
- DR-PSM-12762: create a PNG envelope image showing "QA R94X1" and its Anaheim mailbox number (e.g. render a small HTML page with playwright-cli and screenshot it), Bulk Upload it, then open the item (Assign Mail → Pending / Assigned) → the recipient x1 is AI-suggested ("AI suggested" label, correct name + mailbox).
- DR-PSM-12603: assign one uploaded item to the Closed QA account qa.psm12734.close@softxpertdev.com (account 814126, Anaheim mbx 41922, QA-owned, approved) → no push notification and no New Mail email (developer dashboard Logs → Queued Events / Email, read-only; DB push_notification SELECT).
- DR-PSM-12630: Reports → Closed Accounts: a 0 in "New Items After Closing" is system grey rgb(197,197,197) / #C5C5C5 and not a link.
- DR-D37: Assign Mail recipient dropdown at 390 px width: Closed label + full mailbox number visible (no clipping).
- Upload pending items for yourself with `node tools/psm_bulk_upload.js anaheim-admin@softxpertdev.com 3 test/psm-12419/envelope-sample.png "<SESSION_DIR>/screenshots"` and use only those ops.

