Target: https://manager-prestage.postscanmail.com/dashboard/customers
Type: Re-check on PRESTAGE — PSM-12097 Canadian shipment total + receipt/statement PDFs (was blocked by identity verification)
env: prestage

> USER (2026-10-22): "Yes, verify + add address" — approve abdelrhman@softxpertdev.com's identity verification on prestage (Manager or Operator) and add a shipping address, then ship the Toronto item.
> RULES: Canadian store = Manager Country "Canada" (Toronto 1533, Montreal 867, Vancouver 1595). Expected TOTALS for a Canadian-store charge: "$<n> USD" (footer "Shipping Cost: $X USD"); line items may stay "$". Receipt + billing-statement PDFs of that charge: totals "$<n> USD" (beta/prestage D35: PDFs had no USD). US control item: no USD.
> Accounts: environments/prestage.json (manager_super_admin, operator_admin anaheim-admin@, mailbox_user abdelrhman@ — account 605627, user 583118). Never print passwords. Never Close/Reopen; never Save other Edit Store fields.
> Toronto item already created for abdelrhman@: mail_id 6256993 (shown in the Mailbox inbox as Envelope 100475 "Toronto, ON", store 1533, mailbox 16). Payment: saved card CC 1111 or 4111 1111 1111 1111, 12/30, 123.

## V1: Approve identity verification
1. Manager → Customers → search abdelrhman@softxpertdev.com → customer 605627: find the Identity Verification status/control (customer profile, users tab, or a "Verify"/"Approve" action). If not in Manager, try Operator (store 1533 via Manager Edit Store → Remote Login, or anaheim-admin@) → customer → identity verification. Approve/mark verified. Record exactly what was changed and where.
2. Log in to the Mailbox as abdelrhman@: the "Verify your identity…" banner is gone (or record what remains).

## V2: Add a shipping address
1. Mailbox → SETTINGS → Address Book (https://app-prestage.postscanmail.com/settings/address-book) → add "QA PSM12097", 1950 W Corporate Way, Anaheim, CA 92801, United States (phone 2135550123 if required).

## V3: Ship the Toronto item
1. Inbox → select 100475 (Toronto) → Forward → the new address → cheapest carrier. Record every amount on the carrier/summary step; footer total expected "Shipping Cost: $X USD". Screenshot. Ship Now; record the charge in Billing Statements (amount = displayed, statement id).
2. US control: open (do NOT ship) Forward for an Anaheim item → total without USD. Screenshot.

## V4: PDFs of the Canadian shipment charge
1. Billing & Subscription → Billing Statements → the new "Toronto, ON … Forward Item" row → "Receipt" and "PDF". Save under $SESSION_DIR/logs; `pdftotext -layout`. Record the total strings — expected "$X USD" (D35).
