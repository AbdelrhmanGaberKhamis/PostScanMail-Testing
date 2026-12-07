# Shared rules (PSM-12821 email triggers on BETA, 2026-12-03)
Goal: make beta SEND specific notification emails (new design) to the qa12821 accounts so the tester can compare old vs new. You only TRIGGER the email; the orchestrator reads the inbox. Do not judge the email design.
- Portals: Mailbox https://appbeta.postscanmail.com/mail/inbox (brand 6) · Operator https://operatorbeta.postscanmail.com/ (anaheim-admin@softxpertdev.com) · Manager https://managerbeta.postscanmail.com/ (username helmy / password 1234). All qa12821.* passwords = 12345678.
- Touch ONLY the accounts in your DATA block (+ the extra emails it names). Never touch team accounts (mona/nada/Rafik/Amr/Mostafa or containing "team"), never another executor's accounts.
- Never enter a real card, never pay. Recurly sandbox actions done by Manager on your account are allowed only where your spec says so.
- Developer dashboard: never run any command.
- Beta is slow (loads up to 60–150 s): wait; ONE retry = infra. Close 2FA recommendation (Cancel) and "Share Your Feedback" (X) popups. Avoid native confirm() dialogs where possible.
- API helper (never prints tokens): `MSYS_NO_PATHCONV=1 node tools/psm_op.js <operatorEmail | user:<customerEmail>> <METHOD> "<path>" ['<json>']` (base https://ml-api-beta.maillabs.com/api/v2). Manager API: tools/psm_mgr_api.js (call(method,path,body)). Read-only DB: `MSYS_NO_PATHCONV=1 node tools/pma.js "SELECT …"`.
- Prefer the UI (that is the real user path); use the API only if the UI path is broken, and say so.
- Record for each trigger the exact UTC time the action succeeded, which screen/button, the request + HTTP status, and any error (status, body, errors[].uuid). Screenshot after each trigger.
- Return a table: Trigger | email type | verdict TRIGGERED / FAILED (defect, evidence) / BLOCKED (reason) | UTC time | recipient email | evidence. Keep it short.
