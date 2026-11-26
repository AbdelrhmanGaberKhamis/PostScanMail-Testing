Target: https://operatorbeta.postscanmail.com/
Type: PSM-12734 — Manager and Operator remote login into the customer mailbox: view only, Action Not Allowed on covered items
env: beta

Customer: qa12734_multi (account 814092, Store B Anaheim mbx 27199 unsubscribed; covered items 859270, 859336, 860340, 860341). Never perform an operation that succeeds on another item.

## TC-61 (PSM-T38469) — Operator remote login
Login as operator_admin → Customers → search 27199 (or "QA Multi12734") → "Remote Login" icon → new tab customer Inbox (remote login can stick on /login — retry once). Covered items listed with the Anaheim pill. Select 859270 → Discard, then Forward → record dialog each time (story dialog = PASS; consent / 1583 = FAIL K1; performed = FAIL). Confirm no request (history via operator or customer API).

## TC-60 (PSM-T38468) — Manager remote login
Login to Manager as manager_super_admin → Customers → search 814092 / qa.psm12734.multi → open the customer → green "Remote Login" → customer Inbox. Covered items listed. Select 859336 → Open & Scan and Shred → record dialog; no request created.
Also decode (base64) the remote token payload `original_provider` claim if easily available (do not print the token).
