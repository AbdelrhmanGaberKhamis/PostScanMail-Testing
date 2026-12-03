Target: https://appbeta.postscanmail.com/login
Type: R94 regression — PSM-12734 automations, reactivation, closing, remote login (smoke TC-45/79)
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

## Cases to run (12)
- R-TC-60 (PSM-T38468) — [Mailbox][Authorization] check that a Manager through Remote Login should view covered items but get Action Not Allowed on any operation
- R-TC-61 (PSM-T38469) — [Mailbox][Authorization] check that an Operator through Remote Login should view covered items but get Action Not Allowed on any operation
- R-TC-52 (PSM-T38460) — [Mailbox][Functional] check that the system should not show 1583 banners or change the 1583 tab when an item is assigned to a closed US address
- R-TC-38 (PSM-T38445) — [Mailbox][Functional] check that the system should not auto-scan a covered item while scanning items of the account's active store
- R-TC-39 (PSM-T38446) — [Mailbox][Functional] check that the system should not apply a user automation rule to a covered item
- R-TC-40 (PSM-T38447) — [Mailbox][Functional] check that the system should not apply auto-discard, auto-shred or avoid-storage rules to a covered item
- R-TC-42 (PSM-T38449) — [Mailbox][Functional] check that the system should skip covered items in automations whether the account is Active, Suspended or Closed
- R-TC-45 (PSM-T38452) — [Mailbox][Functional] check that user should regain operations on old items after resubscribing to the address
- R-TC-46 (PSM-T38453) — [Mailbox][Functional] check that user should regain operations after re-adding an address the Operator closed
- R-TC-79 (PSM-T38890) — [Mailbox][Functional] check that user should get only Move, Star, Download and Email as PDF on items assigned before and after a Manager closes one subscription of a multi-address account
- R-TC-57 (PSM-T38465) — [Mailbox][Functional] check that the system should not create Discard requests for covered items when the account is closed
- R-TC-58 (PSM-T38466) — [Mailbox][Functional] check that the system should keep the earlier automatic Discard requests of items assigned before the deactivation when the account is closed

## DATA (fresh accounts created 2026-12-02 for this regression; Active, 1583 accepted at Anaheim; password = defaults.password)
- **w1** = qa.r94reg.w1@softxpertdev.com — "QA R94W1", account 820530 (#144375), user 814696. Anaheim mbx 38 (sub 472971, site 101, alias 839901); Albuquerque mbx 472 (sub 472972, site 1022, alias 839901). Items (item id/barcode): ANA: 6190053/860661, 6190054/860662, 6190055/860663 · ABQ: 6190093/117003
- **w2** = qa.r94reg.w2@softxpertdev.com — "QA R94W2", account 820531 (#904735), user 814697. Anaheim mbx 39 (sub 472973, site 101, alias 839902); Albuquerque mbx 473 (sub 472974, site 1022, alias 839902). Items (item id/barcode): ANA: 6190056/860664, 6190057/860665, 6190058/860666 · ABQ: 6190094/117004
- **w3** = qa.r94reg.w3@softxpertdev.com — "QA R94W3", account 820532 (#106307), user 814698. Anaheim mbx 40 (sub 472975, site 101, alias 839903); Albuquerque mbx 476 (sub 472976, site 1022, alias 839903). Items (item id/barcode): ANA: 6190059/860667, 6190060/860668, 6190061/860669 · ABQ: 6190095/117005
- "Covered item" = item assigned WHILE its store subscription is Closed / Deactivated / Unsubscribed. Build it: customer deactivates/unsubscribes the Anaheim address (or operator closes it), then assign NEW items to that Anaheim mailbox through Upload By Customer. Items #0..#n in DATA were assigned BEFORE (they get automatic Discard - Pending when the customer deactivates).
- Current rule (2026-11-26, overrides the reference): Move to folder, Star, Download, Email as PDF ALLOWED on before- and after-items; everything else → "Action Not Allowed" dialog (UI) / **422 code 9499** (API). The store option "Require USPS Form 1583 for Mail Operations" stays as it is (do NOT change store settings); if an API call returns 403 code 123 consent, record it as FAIL (K1 regression).
- w1: customer deactivates Anaheim, covered items → TC-60 (Manager Remote Login view + Action Not Allowed), TC-61 (Operator remote login), TC-52 (no 1583 banner/tab change when a covered item arrives), automations TC-38/39/40/42 (create the user automation rules on w1 yourself; delete them at the end), then TC-45 customer resubscribes → operations return.
- w2: operator closes Anaheim → covered item → TC-46 customer re-adds the address → operations return. Then TC-57/58: close the whole w2 account (customer or operator per the case) → no Discard requests for covered items; earlier automatic Discards kept.
- w3: TC-79 Manager closes ONE subscription (Anaheim) of the multi-address account → only Move/Star/Download/Email PDF on its before/after items.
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


# Reference — test/psm-12734/06-remote-login.md (procedure only; data superseded by DATA above)
Target: https://operatorbeta.postscanmail.com/
Type: PSM-12734 — Manager and Operator remote login into the customer mailbox: view only, Action Not Allowed on covered items
env: beta

Customer: qa12734_multi (account 814092, Store B Anaheim mbx 27199 unsubscribed; covered items 859270, 859336, 860340, 860341). Never perform an operation that succeeds on another item.

## TC-61 (PSM-T38469) — Operator remote login
Login as operator_admin → Customers → search 27199 (or "QA Multi12734") → "Remote Login" icon → new tab customer Inbox (remote login can stick on /login — retry once). Covered items listed with the Anaheim pill. Select 859270 → Discard, then Forward → record dialog each time (story dialog = PASS; consent / 1583 = FAIL K1; performed = FAIL). Confirm no request (history via operator or customer API).

## TC-60 (PSM-T38468) — Manager remote login
Login to Manager as manager_super_admin → Customers → search 814092 / qa.psm12734.multi → open the customer → green "Remote Login" → customer Inbox. Covered items listed. Select 859336 → Open & Scan and Shred → record dialog; no request created.
Also decode (base64) the remote token payload `original_provider` claim if easily available (do not print the token).


# Reference — test/psm-12734/09-multi-automation-reactivation.md (procedure only; data superseded by DATA above)
Target: https://appbeta.postscanmail.com/login
Type: PSM-12734 — automations / Auto Scan skip covered items, HIPAA remote view, then reactivation of Store B (no retroactive rules, pending requests kept), Cleveland 1583 cycle
env: beta

FINAL WAVE — runs alone after every other qa12734_multi spec. Stateful, in order, one session. Account: qa12734_multi (814092, user 806713, alias 837573). Destructive actions approved for this account.
Reserved pending ops: Store B Anaheim (site 101, operator anaheim-admin@): **20818673** (859978), **20816289** (859620) while Store B is still unsubscribed; **20816287** (859619) after reactivation. Store A Albuquerque (site 1022, operator albuquerque-admin@): **20823468** (116518), **20823469** (116519).
Assign: `MSYS_NO_PATHCONV=1 node tools/psm12734_data.js assign <operatorEmail> <opId> 806713 837573`.

## Part 1 — rules ON, then new items arrive
1. Settings → automation / Mail Handling rules: enable "Enable Auto Scan" (scan all incoming mail) and create a user rule acting on ALL items: "Star / add to favorites" (or "Move to folder QA12734") for every new item. If there is a system rule for auto-discard / auto-shred / avoid storage, record which exist; enable one "avoid storage"-type rule only if it does not destroy Store A items (otherwise record as not run). Screenshot the settings.
2. Assign 20818673 + 20816289 to Store B (anaheim-admin@) and 20823468 + 20823469 to Store A (albuquerque-admin@). Record UTC times.
3. Wait ~2 min, refresh.

## TC-38 (PSM-T38445) — Auto Scan skips covered items, scans Store A items
859978 / 859620: no Open & Scan request; 116518 / 116519: Open & Scan request created.
## TC-39 (PSM-T38446) — user automation rule not applied to covered items (Store B not starred/moved; Store A yes)
## TC-40 (PSM-T38447) — auto-discard / auto-shred / avoid-storage not applied to covered items (record what could be tested; BLOCKED parts with reason)
## TC-41 (PSM-T38448) — no automatic AI summary for covered items (record if AI summary automation exists; else BLOCKED)
## TC-42 (PSM-T38449) — Active part: covered items skipped while the account is Active (Suspended part BLOCKED, Closed part in spec 07)

## TC-62 (PSM-T38470) — Manager remote login keeps HIPAA restrictions on covered items
Manager → Customers → 814092 → is there a HIPAA setting for the account/store? If HIPAA can be enabled without affecting other accounts, enable it, Remote Login, check covered item content/visibility, then disable HIPAA again. If HIPAA is only a store-level setting for Anaheim (shared by every customer) → do NOT change it → BLOCKED (record where it lives).

## Part 2 — reactivation of Store B
## TC-45 (PSM-T38452) — resubscribe to Store B → operations return
Settings → Manage Addresses → Add Address → California → Anaheim → Starter → Add (card 4111 1111 1111 1111, 12/2030, 123 if asked). Expect same sub 467219 / mbx 27199 Active (`node tools/psm12734_data.js subs qa.psm12734.multi@softxpertdev.com`). Then 859270 → Open & Scan → normal behaviour (request created, or the CURRENT 1583 rule for Anaheim whose form was never submitted — record exact message).
## TC-43 (PSM-T38450) — "all items" rules not applied retroactively
Right after the reactivation: 859978 / 859620 / 859270 / 859336 still not starred and no scan request (re-check once more at the end of the spec). Then assign 20816287 to Store B → new item 859619 IS starred and gets an Open & Scan request (subject to 1583 — record).
## TC-44 (PSM-T38451) — "upcoming items" rule ignores old items after reactivation (if the rule UI has "upcoming items only" option; record)
## TC-48 (PSM-T38456) — pending requests and item-status rules kept after reactivation
859123 (old item with pending automatic Discard): Discard still pending after reactivation; Open & Scan on it → "already has a pending request"-type validation (not the subscription message). Do NOT cancel it unless the TC step requires (TC step 6: cancel → record current behaviour).

## Part 3 — TC-56 (PSM-T38464) steps 3–6 (Cleveland)
Settings → Manage Addresses → "Deactivate this address" on Cleveland → confirm → 1583 wizard: Cleveland not offered → Add Address → Ohio → Cleveland → Starter → Add → same mbx 537 → wizard lists Cleveland again. Do not submit the 1583 form.

## Clean-up
Turn Auto Scan and the user rule OFF at the end. Record final subscription statuses.


# Reference — test/psm-12734/07-opclose-and-close.md (procedure only; data superseded by DATA above)
Target: https://appbeta.postscanmail.com/login
Type: PSM-12734 — Operator-closed subscription (restricted, then re-added), account closure with covered items (no Discard, earlier auto-Discard cancelled, closure not blocked by covered items)
env: beta

Stateful — run in order. Two accounts owned by this spec (destructive actions approved): qa12734_opclose and qa12734_close.

### Part A — qa12734_opclose (account 814127; Anaheim mbx 37136 sub 467281 closed by the Operator 2026-11-25 12:29:18; covered 859628 (6183219), 859621 (6183212); Albuquerque mbx 229 item 116516 (6185935))

## TC-11 (PSM-T38418) — items of a store subscription closed by the Operator are restricted
Login as qa12734_opclose → inbox shows 859628 / 859621 with the Anaheim pill → select 859628 → Open & Scan → record dialog (story = PASS; consent = FAIL K1); no request created.
Also: Settings → USPS Form 1583 wizard → Anaheim not eligible (only Albuquerque) — record (part of TC-56).

## TC-46 (PSM-T38453) — regain operations after re-adding the Operator-closed address
Settings → Manage Addresses → Add Address → California → Anaheim (92801) → Starter plan → Add (card on file; if a card is asked use 4111 1111 1111 1111, 12/2030, CVV 123). Expect the SAME subscription 467281 / mailbox 37136 Active (check `node tools/psm12734_data.js subs qa.psm12734.opclose@softxpertdev.com`). Then 859628 → Open & Scan → request accepted as a normal item (or the current 1583/consent rule for a re-added US address — record). 1583 wizard lists Anaheim again (TC-56 steps 8–9).

### Part B — qa12734_close (account 814126; Anaheim mbx 41922 sub 467279 deactivated by the customer 2026-11-25 12:29:42; old item 859624 (6183215) with automatic Discard pending; covered 859626 (6183217), 859627 (6183218); Albuquerque mbx 219 item 116515 (6185934))

## TC-59 (PSM-T38467) — closing blocked only by in-progress operations / automatic shipments, not by covered items
Login as qa12734_close → request Open & Scan on Albuquerque item 116515 (creates an in-progress operation) → Settings → Close account → record whether closing is blocked and the exact message (expected: blocked by the in-progress operation, covered items not mentioned). Then cancel that scan request (Cancel Operations) — the TC says "complete it in the Operator app"; cancelling is acceptable, record which you did — and try again → the account closes although covered items exist (reason "QA PSM-12734"). Record UTC time of the closure.

## TC-57 (PSM-T38465) — no Discard requests for covered items when the account is closed
After the closure: `node tools/psm_op.js anaheim-admin@softxpertdev.com GET "/items/6183217/actions/history?page=1"` and 6183218 → NO Discard (operation 10 / status 9) request. Store A item 6185934 (albuquerque-admin@ token, or DB `SELECT … FROM mail_operation WHERE mail_id=6185934 ORDER BY id DESC LIMIT 3`) follows today's customer-closure behaviour (automatic Discard request) — record.

## TC-58 (PSM-T38466) — earlier automatic Discard requests are cancelled on account closure
Item 6183215 (859624): its pending Discard request (status 9) is now cancelled; the item stays with no pending request. Check history / DB `SELECT id,operation_id,last_status_id FROM mail_operation WHERE mail_id=6183215 ORDER BY id DESC LIMIT 3`.

## TC-42 (PSM-T38449) — Closed part only
Note in the report: Active part is covered by spec 09, Suspended part BLOCKED (beta cannot suspend a multi-store account). Here: after the closure, record that no automation/scan request was created on 6183217/6183218.


# Reference — test/psm-12734/08-single-reopen.md (procedure only; data superseded by DATA above)
Target: https://operatorbeta.postscanmail.com/
Type: PSM-12734 — single-address account closed by the Operator, item assigned while Closed, Manager "Reopen Account" restores operations; 1583 after reopen
env: beta

Stateful — in order. Account owned by this spec: qa12734_single (account 814091, user 806712, alias 837572, Anaheim mbx 25533, sub 467218). Destructive actions approved for this account only. Reserved pending op at site 101: **20818661** (barcode 859974).

## TC-47 (PSM-T38455) — regain operations after a Manager reopens a closed single-address account
1. Operator app (operator_admin) → Customers → search 25533 → profile → "Close Account" → confirm. Record UTC time. The customer can no longer log in (record the login error).
2. Assign the item while Closed: `MSYS_NO_PATHCONV=1 node tools/psm12734_data.js assign anaheim-admin@softxpertdev.com 20818661 806712 837572` (if it fails with 403/404 record the response + uuid — that is a PSM-12698 issue, then the TC is BLOCKED).
3. Manager (manager_super_admin) → Customers → search 814091 / qa.psm12734.single → "Reopen Account" (if the reopen fails with 422 "email without domain", append @softxpertdev.com to the owner email and retry — known, not a blocker).
4. Log in as qa12734_single → the item 859974 is in the inbox → Open & Scan → request accepted as normal (or the normal 1583 rule: "Consent form is required" because no 1583 was ever submitted on this account is the CURRENT behaviour for an active US address — record and mark PASS-with-note if the item otherwise behaves like any other item of an active address; compare with what the UI shows for a normal item).

## TC-56 (PSM-T38464) — steps 10–11 only (1583 after reopen)
After step 3: Settings → USPS Form 1583 tab shown; wizard opens at Recipients (one address); inbox card "USPS Form 1583 required". Do not submit the form.


# Reference — test/psm-12734/13-update-manager-close.md (procedure only; data superseded by DATA above)
Target: https://appbeta.postscanmail.com/login
Type: PSM-12734 update re-test — Manager closed ONE subscription of a multi-address account; items before vs after; plus Anaheim deactivated
env: beta
Read test/psm-12734/12-update-common.md first.
Account qa.psm12734.multi@softxpertdev.com / 12345678 (account 814092, user 806713). Folders: Inbox 625627, QA12734 625663.
- Albuquerque, NM (mbx 15, sub 467222) — CLOSED from the Manager (Close Account → only Albuquerque ticked → Deactivate subscription) on 2026-11-26 14:06:46 UTC. Account stays Active.
  - BEFORE: 116521 (assigned 14:01:53 today), 116517, 116519, 116520 (11-25)
  - AFTER: 116522 (assigned 14:07:02)
- Anaheim, CA (mbx 27199) — deactivated by the customer 2026-11-25 14:26:24 UTC. AFTER items: 860536, 860537, 860541 (assigned today 14:01:55), 860542 (today 14:07:03).
- Cleveland, OH (mbx 537) Active.

## A. Per-item matrix (UI) — items 116521, 116517 (before) · 116522 (after) · 860541, 860542 (Anaheim after)
For each: star, Move To QA12734 (+undo), Digital & Scan Settings → Download, Email PDF Copy; then Open & Scan, Forward, Discard, Shred, Mail Handling → Pickup / Return / Transfer / Consolidate (if listed), Rescan, Summarize Mail, Move to Trash — record each (see common rules).
## B. TC-31/TC-77 mixed selection — tick 116521 + 116522 + 860541 → Open & Scan → record the Please Confirm count/text → Cancel. Then tick 116522 + 860542 only → Star (bulk if available) and Move To → expected both processed.
## C. TC-23 Consolidate / TC-29 Trash on 116522: record exact behaviour.
## D. Manager view: https://managerbeta.postscanmail.com (helmy/1234) → /dashboard/customers/814092 → screenshot the Albuquerque card status + "Deactivated Subscriptions" tab.
Report: matrix table + screenshots + UTC times.
