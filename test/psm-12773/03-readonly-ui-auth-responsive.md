Target: https://operatorbeta.postscanmail.com/
Type: PSM-12773 — read-only: store isolation, non-admin operator, logged-out / expired session, tablet + mobile widths
env: beta

READ-ONLY: never click Save. Other executors are changing store 6 and 1146 settings right now, so the expected number is the value GET /stores/{id}/next-mailbox-number returns at that same moment (call it right before/after reading the UI; both must match). Store 6 baseline next = 8 (may be 21/31/5… during the other run — that is fine).

## TC-12 (PSM-T38947) — each operator sees only their own store's number
operator_admin → Mailbox Settings → record Your Address (Anaheim) + API next for store 6. Then (new session) operator_albuquerque → Mailbox Settings → Albuquerque address + store 920 API next (≈285, the orchestrator is registering customers there so it may grow). The numbers come from each store's own endpoint (check the network call URL contains /stores/6/ vs /stores/920/). Store-6 token calling /stores/920/next-mailbox-number → 403 (record body + uuid).

## TC-28 (PSM-T38964) — non-admin operator
Login operator_role (qa.psm12419.op@softxpertdev.com, store 6, Operator role). Settings → Mailbox Settings: record whether it opens, read-only or hidden. If it opens: Your Address = store-6 API next at that moment. Do NOT Save.

## TC-29 (PSM-T38965) — no session
New private session: open https://operatorbeta.postscanmail.com/settings/mailbox-settings → login page, no Your Address. Record calls (401 or none). Log in as operator_admin → Mailbox Settings shows the number.

## TC-30 (PSM-T38966) — expired session
Logged in on Mailbox Settings → set localStorage auth_token to "expired" → reload → login page (GET /operators/actions/me 401). Log in again → page works.

## TC-36 (PSM-T38972) — tablet 768 px
Viewport 768×1024, operator_admin, Mailbox Settings: no horizontal scroll (`document.documentElement.scrollWidth <= innerWidth`), Your Address fully visible (not clipped). Screenshot.

## TC-37 (PSM-T38973) — mobile 375 px
Viewport 375×812: radios + range fields reachable, Your Address readable; toggle Hide mailbox number (do NOT Save) → prefix+number disappear and come back; then reload to discard. Screenshot both states.
