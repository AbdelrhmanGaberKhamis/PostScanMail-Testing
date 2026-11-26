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
