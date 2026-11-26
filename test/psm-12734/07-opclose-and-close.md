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
