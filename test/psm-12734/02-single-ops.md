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
