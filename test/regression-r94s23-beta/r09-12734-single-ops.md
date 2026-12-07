Target: https://appbeta.postscanmail.com/login
Type: R94 regression — PSM-12734 covered items UI + single operations (smoke TC-01/02/05/14/15/18) + DR 12813/12808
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

## Cases to run (17)
- R-TC-01 (PSM-T38408) — [Mailbox][UI] check that user should see mail items of a closed/deactivated store subscription in the inbox
- R-TC-02 (PSM-T38409) — [Mailbox][UI] check that user should see the closed address city, state and postal code beside each covered mail item
- R-TC-08 (PSM-T38415) — [Mailbox][Functional] check that user should open the details of a covered mail item without any error
- R-TC-05 (PSM-T38412) — [Mailbox][UI] check that user should see the Action Not Allowed dialog with the exact title, text and current controls for one covered item
- R-TC-12 (PSM-T38419) — [Mailbox][Functional] check that user should find covered items restricted while the account is Active
- R-TC-10 (PSM-T38417) — [Mailbox][Functional] check that user should find the items of an Unsubscribed address restricted
- R-TC-14 (PSM-T38421) — [Mailbox][Functional] check that user should keep all current operations on items of the account's active store subscriptions
- R-TC-15 (PSM-T38422) — [Mailbox][Functional] check that user should not request Open & Scan on a covered mail item
- R-TC-17 (PSM-T38424) — [Mailbox][Functional] check that user should not request Forward on a covered mail item
- R-TC-18 (PSM-T38425) — [Mailbox][Functional] check that user should not request Pickup on a covered mail item
- R-TC-19 (PSM-T38426) — [Mailbox][Functional] check that user should not request Discard on a covered mail item
- R-TC-20 (PSM-T38427) — [Mailbox][Functional] check that user should not request Shred on a covered mail item
- R-TC-09 (PSM-T38416) — [Mailbox][Functional] check that user should get the same rule on items assigned before and after the deactivation with Move, Star, Download and Email as PDF allowed and other operations restricted
- R-TC-75 (PSM-T38483) — [Mailbox][Functional] check that user should download and email as PDF an item assigned before the deactivation as today
- R-TC-11 (PSM-T38418) — [Mailbox][Functional] check that user should find the items of a store subscription closed by the Operator restricted
- R-DR-PSM-12813 (DR-PSM-12813) — [Mailbox][UI] check that user should see the subscription restriction (not "no active mailboxes") on Transfer of a covered mail item (PSM-12813)
- R-DR-PSM-12808 (DR-PSM-12808) — [Mailbox][Functional] check that user should star a covered mail item (by design after the 2026-11-26 rule update, PSM-12808)

## DATA (fresh accounts created 2026-12-02 for this regression; Active, 1583 accepted at Anaheim; password = defaults.password)
- **u1** = qa.r94reg.u1b@softxpertdev.com — "QA R94U1B", account 833667 (#103151), user 830992. Anaheim mbx 52 (sub 484713, site 101, alias 844542); Albuquerque mbx 513 (sub 484714, site 1022, alias 844542). Items (item id/barcode): ANA: 6197776/860806, 6197777/860807, 6197778/860808 · ABQ: 6197794/117042, 6197795/117043
- **u2** = qa.r94reg.u2@softxpertdev.com — "QA R94U2", account 820528 (#100529), user 814694. Anaheim mbx 36 (sub 472967, site 101, alias 839899); Albuquerque mbx 466 (sub 472968, site 1022, alias 839899). Items (item id/barcode): ANA: 6190048/860656, 6190049/860657 · ABQ: 6190090/117000
- "Covered item" = item assigned WHILE its store subscription is Closed / Deactivated / Unsubscribed. Build it: customer deactivates/unsubscribes the Anaheim address (or operator closes it), then assign NEW items to that Anaheim mailbox through Upload By Customer. Items #0..#n in DATA were assigned BEFORE (they get automatic Discard - Pending when the customer deactivates).
- Current rule (2026-11-26, overrides the reference): Move to folder, Star, Download, Email as PDF ALLOWED on before- and after-items; everything else → "Action Not Allowed" dialog (UI) / **422 code 9499** (API). The store option "Require USPS Form 1583 for Mail Operations" stays as it is (do NOT change store settings); if an API call returns 403 code 123 consent, record it as FAIL (K1 regression).
- u1: customer UNSUBSCRIBES (or deactivates — record which) the Anaheim address, assign 2 covered items → TC-01/02/08/05/12/10/14 (Albuquerque items = active store) /15/17/18/19/20/09/75, DR-PSM-12813 (Transfer → subscription restriction message, not "no active mailboxes"), DR-PSM-12808 (Star a covered item → ALLOWED now; unstar after).
- u2: operator_admin closes u2's Anaheim subscription, assign 1 covered item → TC-11.
## How to build states on your accounts (all approved for YOUR DATA accounts only)
- Customer requests: `node tools/psm_op.js user:<email> POST /items/actions/open '{"ids":[<itemId>]}'` (Scan), `/items/actions/shred '{"ids":[..],"ddc":0}'`, `/items/actions/recycle '{"ids":[..],"ddc":0}'` (Discard).
- Assign MORE items to your accounts: Operator → Upload New Mail → Upload By Customer (search the mailbox number) with test/psm-12419/envelope-sample.png, or `node tools/psm_bulk_upload.js <operatorEmail> <n> test/psm-12419/envelope-sample.png "<SESSION_DIR>/screenshots"` then lock + complete-assign one of YOUR new pending ops (`node tools/psm12734_data.js assign <operatorEmail> <opId> <userId> <aliasId>`; list pending ops with `node tools/psm12734_data.js find <operatorEmail> <site> <mailbox>` and take only ops created by your own upload). Large Envelope / Package: `UPLOAD_TYPE="Large Envelope" node tools/psm_bulk_upload.js …`.
- Customer deactivates / unsubscribes a store address: Mailbox → Settings → Mailing Addresses (address row action, record the exact labels) — keep at least one other active address so the account stays Active, unless your case closes the account.
- Operator closes a store subscription / account: Operator → Customers → <mailbox> → Close Account (Anaheim and DEMO = direct close; Atlanta = close REQUEST confirmed by Manager).
- Manager (helmy, https://managerbeta.postscanmail.com/dashboard/customers/<accountId>): confirm/reject close requests, Close Account (tick single subscriptions on multi-address accounts), Reopen Account, Suspend, Remote Login. If Reopen returns 422 for the owner email, append nothing — these accounts already have @softxpertdev.com emails; record it.
- Item checks: `node tools/psm_op.js anaheim-admin@softxpertdev.com GET "/items/actions/barcode?barcode=<barcode>"` (last_mail_operation: operation_id 8 Scan, 9 Shred, 10 Discard/Recycle, 5 Ship; last_status_id; cancellation), or the API catalogs named in the reference (tokens: `node integration/psm_tokens.js` / `node integration/psm12707_tokens.js`; if a catalog entry has the old account baked in, call the same path with psm_op.js instead).
- Mailbox numbers in the reference files (29657, 33885, 118, 18182 …) are the OLD accounts: use your DATA mailbox numbers.
- Steps/expected: releases/R94/R94 S2/PSM-12734 - Mailbox — Display Mail Assigned After Store Subscription Closing or Deactivation and Restrict Operations/02_Test-Cases/PSM-12734_cases.json


# Reference — story common facts (original run; data superseded by DATA above)
# PSM-12734 – UPDATE 2026-11-26 (tester): new expected behaviour
For a customer with a deactivated / closed store subscription these actions are now ENABLED (front + backend), on items assigned BEFORE and AFTER the deactivation:
- Move to folder · Star (favorite) · Download content · Email as PDF
Every other operation on items assigned AFTER the deactivation/closure stays restricted ("Action Not Allowed" — "This mail item cannot be processed because it belongs to a closed or deactivated store subscription."):
Open & Scan, Rescan, Forward, Pickup, Discard, Shred, Return to Mailroom, Transfer, Consolidate, AI summary, Move to Trash.
Items assigned BEFORE keep today's behaviour (the request dialog opens normally / or the item's existing pending-request rule).
Rules: NEVER submit a real request (Open & Scan, Forward, Pickup, Discard, Shred, Return, Transfer, Consolidate): open the dialog/wizard, record what you see, Cancel. NEVER Transfer anything.
The 4 enabled actions you DO perform for real, then undo: star → unstar; Move To QA12734 → move back to Inbox; Download → record the file name/size (or the download request); Email as PDF → open the dialog, send to the account's own email if the form asks, record the success toast.
Record per item × action: "allowed (what happened)" / "Action Not Allowed — exact text" / "disabled/hidden" / other message (exact). Screenshot every unexpected result.
Mailbox: https://appbeta.postscanmail.com/login — close 2FA / "Share Your Feedback" popups. Barcodes are not unique system-wide: identify rows by barcode in the account's own inbox + the address pill.
Never cd into the session folder (MAX_PATH); use absolute paths. Never use playwright-cli run-code.


# Reference — test/psm-12734/01-view-ui.md (procedure only; data superseded by DATA above)
Target: https://appbeta.postscanmail.com/login
Type: PSM-12734 — inbox visibility, address pill, status, single-item dialog, filter by address, 1583 views, responsive / mobile view
env: beta

Login as qa12734_multi. Read-only on the account (do not request any operation except the single blocked click each TC asks for). Read each TC's steps/expected in PSM-12734_cases.json.

## TC-01 (PSM-T38408) — covered items listed in the inbox
Expected adapted to today's data: Inbox lists the 4 covered Store B items (859270, 859336, 860340, 860341) and the Store A items (116484, 116485, 116486, 116517); the pre-deactivation item 859123 is in Trash (record where it appears). No item missing/duplicated; compare with GET /items?page=1&is_trashed=0.

## TC-02 (PSM-T38409) — closed address city, state, postal code beside each covered item
Row pill and item details/info of 859270 show the Anaheim address (record exact text, e.g. "Anaheim, CA" / "92801"). Compare with an Albuquerque item.

## TC-03 (PSM-T38410) — current status of each covered item
Open 859270 and 859336 details → status shown (Inbox / Assign Complete equivalents), matches GET /items/{id}/actions/history.

## TC-04 (PSM-T38411) — buttons enabled, no badge
Select 859270 → toolbar buttons enabled, no extra badge/icon on the row other than the address pill. Screenshot.

## TC-05 (PSM-T38412) — Action Not Allowed dialog exact title/text/controls for one item
Select 859270 → click Open & Scan → record the dialog title, text, buttons verbatim. Expected story text (see common). If the 1583 / consent message appears instead → FAIL K1. Confirm no request was created (history).

## TC-08 (PSM-T38415) — open details of a covered item without error
Open 859336 details (Envelope / Info tabs), no console error, marked read.

## TC-50 (PSM-T38458) — closed address in Filter by Address
Filter by Address dropdown lists Anaheim (closed) like Albuquerque and Cleveland (format, order, no label).

## TC-51 (PSM-T38459) — filter by the closed address shows only its items
Select Anaheim → only the 4 covered items (+ 859123 if shown in Inbox scope) appear; select Albuquerque → only its items.

## TC-52 (PSM-T38460) — no 1583 banners / tab change because of the covered items
Settings → USPS Form 1583 tab and inbox banners: record state; no banner/tab change caused by the Anaheim assignments (Albuquerque is Accepted, Cleveland not submitted — record exactly what shows).

## TC-53 (PSM-T38461) — closed address not eligible in the 1583 wizard
Settings → USPS Form 1583 → "Fill Out USPS Form 1583" → address step: Anaheim NOT offered (Albuquerque/Cleveland only, record). Do NOT submit the form — cancel/close the wizard.

## TC-73 (PSM-T38481) — tablet + desktop widths
Resize to 768x1024 and 1440x900: address pill + single dialog (Open & Scan on 859270) readable, not clipped. Screenshots each width.

## TC-74 (PSM-T38482) — mobile web view
Resize to 390x844: covered items listed with address; Open & Scan on 859270 → dialog readable. Screenshot.


# Reference — test/psm-12734/02-single-ops.md (procedure only; data superseded by DATA above)
Target: https://appbeta.postscanmail.com/login
Type: PSM-12734 — every blocked single-item operation on a covered item (UI), then refresh and confirm no request was created
env: beta

Login as qa12734_multi. Use covered item **859270 (6182754)** for every TC (if a TC needs a second item use 859336 (6182926)). For each TC: select only that item → trigger the operation exactly as the TC says → record the dialog title + text + buttons verbatim (screenshot) → close it → GET /items/6182754/actions/history (or refresh + details) proves no new request/status. Also record the network call the UI made (if any) with status + body + errors[].uuid.
- Story dialog shown → PASS (if no request created).
- Consent / 1583 message or a 403 code 123 → FAIL — K1.
- Operation actually performed (request created, item moved/starred/trashed) → FAIL — new defect (record everything, then undo it if the UI allows: un-star, move back, restore from trash, cancel the request).

## TC-12 (PSM-T38419) — covered items restricted while the account is Active (Shred)
## TC-10 (PSM-T38417) — items of an Unsubscribed address restricted (Open & Scan). Store B IS the customer-unsubscribed address (status 6); use it as "Store C".
## TC-15 (PSM-T38422) — Open & Scan
## TC-17 (PSM-T38424) — Forward (the check must appear before the forward wizard)
## TC-18 (PSM-T38425) — Pickup (Mail Handling ▾ → Pickup / Local Pick Up)
## TC-19 (PSM-T38426) — Discard
## TC-20 (PSM-T38427) — Shred
## TC-21 (PSM-T38428) — Return to Sender
## TC-22 (PSM-T38429) — Transfer to another user (record if the option is absent for this account → BLOCKED with reason)
## TC-23 (PSM-T38430) — Consolidate / mark for consolidation
## TC-24 (PSM-T38431) — Email as PDF (record if the option is absent for an unscanned item → note it)
## TC-25 (PSM-T38432) — Download
## TC-26 (PSM-T38433) — AI summary
## TC-27 (PSM-T38434) — Move to a folder (create/choose a folder "QA12734")
## TC-28 (PSM-T38435) — Add to favorites (star)
## TC-29 (PSM-T38436) — Move to trash


# Reference — test/psm-12734/04-old-items.md (procedure only; data superseded by DATA above)
Target: https://appbeta.postscanmail.com/login
Type: PSM-12734 — items assigned BEFORE the deactivation keep current behaviour (PO PQ-1); API old vs new
env: beta

Stateful — one session, in order. Login as qa12734_multi.
Old item: **859123 (6182319)** — Store B Anaheim, assigned 2026-11-12 12:02 (before the 12:07:58 deactivation), now in Trash with the automatic Discard request pending (status 9). Covered (new) item for comparison: 860340 (6185728).
Expected rule: old items keep TODAY's behaviour (whatever the current app allows: e.g. cancel the pending Discard, move to folder, favorite, download/email PDF when available). Any "Action Not Allowed / closed or deactivated store subscription" message on 859123 is a FAIL (old item wrongly restricted). A 1583/consent message on 859123 → record as K1-like (QUESTION: is today's behaviour also blocked by 1583?).

## TC-09 (PSM-T38416) — old items keep current operations while new items are restricted
Compare 859123 vs 860340 for: favorite (star), Move To folder, Open & Scan. Record each result.

## TC-16 (PSM-T38423) — Rescan on a scanned item assigned before the deactivation
859123 was never scanned → if no scanned old item exists → BLOCKED (no scanned pre-deactivation item on Store B).

## TC-30 (PSM-T38437) — cancel the automatic Discard request of the old item
Trash → 859123 → Cancel Operations ▾ → cancel the Discard request → record the current behaviour (allowed? message?). Item history before/after.

## TC-75 (PSM-T38483) — download / email as PDF on an old item as today
On 859123: Download and Email as PDF (if offered for an unscanned item; if not offered → record "not available as today" and PASS only if the same is true for an active-store unscanned item 116486 — compare).

## TC-76 (PSM-T38484) — move the old item to a folder and add it to favorites as today
859123 → Move To folder "QA12734" (create if needed) → star it. Then undo (unstar, move back to Inbox/Trash as it was).

## TC-78 (PSM-T38486) — API: accept actions on old items, reject on new
Capture the UI requests used above (favorite / move / cancel) and replay them via `node tools/psm_op.js user:qa.psm12734.multi@softxpertdev.com …` for 6182319 (expect success as today) and for 6185728 (expect 422 Action Not Allowed; 403 code 123 → FAIL K1). Also POST /items/actions/open {"ids":[6182319]} → record. Undo any change on 6182319 afterwards.


# Reference — test/psm-12734/14-update-deactivated.md (procedure only; data superseded by DATA above)
Target: https://appbeta.postscanmail.com/login
Type: PSM-12734 update re-test — customer-deactivated address; items before vs after; responsive + transfer message
env: beta
Read test/psm-12734/12-update-common.md first.
Account qa.psm12734.opclose@softxpertdev.com / 12345678 (account 814127, user 806748). Folders: Inbox 625662, QA12734 625664.
Anaheim, CA (mbx 37136, sub 467281) deactivated by the customer 2026-11-25 14:19:14 UTC (auto Discard submitted for older items).
- BEFORE: 859628, 859621 (Discard pending since the deactivation)
- AFTER: 860343, 860344
- Albuquerque, NM (mbx 229) Active: 116516 (eligible, comparison)

## A. Per-item matrix (UI) — 859628, 860343, 860344, 116516
Same action list as the common rules: star, Move To (+undo), Download, Email PDF, Open & Scan, Forward, Discard, Shred, Pickup, Return, Transfer (record exact message — D64), Consolidate, Rescan, Summarize, Trash.
## B. TC-77 mixed old/new — tick 859628 + 860343 + 116516 → Open & Scan → Please Confirm count/text → Cancel. Tick 859628 + 860343 → Star → both starred? (undo).
## C. TC-73 / D65 — DevTools device 768×1024 and 1280×800: inbox row of 860343 (address pill, barcode, date readable?) + open the Action Not Allowed dialog; screenshot both widths.
Report: matrix table + screenshots + UTC times.
