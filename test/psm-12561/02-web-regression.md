Target: https://appbeta.postscanmail.com/login
Type: PSM-12561 — Web Mailbox: other RA fields unchanged, label/position, session expiry, responsive
env: beta

Customer = `mailbox_user` (abdelrhman@softxpertdev.com, account 600811), store 1174 address (mbx 3021). Expected Email = me84@softxpertdev.com.

## TC-09 (PSM-T38900) — Name, Physical Address, Phone, Annual Fees, Renewal Date unchanged
Open the store 1174 details. Compare with the data source: Name = "PSM Registered Agent Inc.2" and address from `instore_registered_agent` (instore_id 1174: address "test", city "test", state HI — query it with pma.js for the full row incl. zip/address_line2), Phone = store 1174 support phone (query `SELECT support_phone FROM instore WHERE id=1174`), Renewal Date vs `registered_agent_subscription.next_renewal_date` for uas 483766 (2026-11-25 13:21:13), Annual Fees as shown (record value + currency format). Any mismatch with the DB that is NOT the Email field → FAIL (or QUESTION if the mapping is unclear).

## TC-10 (PSM-T38901) — Email label and position unchanged
Record the field order in the modal; Email keeps the label "Email", the same position and the same styling as the other fields; the value is not cut/overlapping.

## TC-13 (PSM-T38904) — session expires before opening RA details
Log in, open Settings → Registered Agent, then remove `auth_token` from localStorage (and `auth_token_date`), click the details action → no RA data shown; API 401 and redirect to login.

## TC-14 (PSM-T38905) — tablet and mobile viewports
Resize to 768x1024, open the store 1174 details → modal fits, Email = me84@ readable; resize to 375x812 → no horizontal scroll, Email not truncated; tap the Email copy icon → me84@ copied. Screenshot both.
