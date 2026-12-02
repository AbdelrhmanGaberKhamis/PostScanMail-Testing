Target: https://appbeta.postscanmail.com/login
Type: PSM-12561 — Web Mailbox: brand support email shown (multi-address account abdelrhman@), self-brand store, copy action
env: beta

Customer = `mailbox_user` (abdelrhman@softxpertdev.com, account 600811): RA on store 1174 (mbx 3021; store email me1174@, brand 6 email **me84@**) and store 6 (mbx 32924; self-brand, me84@).

## TC-01 (PSM-T38892) — Email = brand support email
Log in, Settings → Registered Agent, open details of the store **1174** address. Email must be **me84@softxpertdev.com** exactly. Capture the network request(s) + response (with_brand_store=1? brand_store.support_email?).

## TC-02 (PSM-T38893) — store contact email not shown
Same modal: **me1174@softxpertdev.com** must not appear anywhere in the modal.

## TC-05 (PSM-T38896) — store that is its own brand store
Open details of the store **6** address → Email = **me84@softxpertdev.com** (its own support email).

## TC-07 (PSM-T38898) — copy action copies the brand email
In the store 1174 details, click the copy icon next to Email → copied confirmation; paste into the Inbox search field (or read the clipboard via playwright) → **me84@softxpertdev.com**, not me1174@. Clear the search afterwards.

## TC-11 (PSM-T38902) — other RA actions unchanged
Copy icons of the other fields copy their own values; close (X / Close) and reopen the modal → same values, no console errors; other buttons on the Registered Agent page work as before (do NOT complete any purchase / subscription / cancellation).
