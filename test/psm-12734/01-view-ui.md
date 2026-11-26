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
