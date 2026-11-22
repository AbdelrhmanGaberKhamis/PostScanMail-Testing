Target: https://appbeta.postscanmail.com/login
Type: Exploratory charters — PSM-12097 Mailbox: USD currency identifier for Canadian stores — Add Address, Plan Overview, Change Plan (functional, UI, regression, responsive, accessibility)
env: beta

> STORY: monetary values related to a store whose country is CANADA show "USD" after the amount; non-Canada stores keep the existing identifier ("$" only); amounts and all financial logic unchanged.
> EXPECTED FORMAT (user, 2026-10-19): **"$10.00 USD"** — keep "$", add " USD" after the number; with a period: "$10 USD/month". Only TOTALS must carry USD (line items may stay "$"). Scope = the story's list only; anything else (e.g. Billing Statements page, Balance Due) is an OBSERVATION, not a defect.
> Account: abdelrhman@softxpertdev.com (account 600811; password from environments/beta.json users.mailbox_user, never print). Addresses: Anaheim CA (US, store 6), Enterprise AL (US, store 1174), "Canada, 21320" (store 24181 "test", CANADA).
> Add Address: SETTINGS → Account Settings → Manage Addresses (https://appbeta.postscanmail.com/settings/addresses) → "Add Address" → state list; "Non US Locations" lists 13 stores: Canadian = Vancouver (Phantom Couriers, store 668, from $15), Montreal (Chasseurs Courrier, 867, from $25), Toronto (from $10) — others are NOT Canadian (e.g. ZEOH GmbH Baar/Zurich 1521/1529 Switzerland, Mailbox Group Ltd 568, My Mailbox Services 651, Expat Hub 1103, MYPOSTE 747) → must stay "$" only. Recon 2026-10-19: Canadian cards show "Starting at $15 USD/month"; US cards "Starting at $10/month".
> Plan Overview: Billing & Subscription → "Plan Overview" (https://appbeta.postscanmail.com/settings/plan-overview).
> WRITES ALLOWED (user): complete flows on beta. Payment: use the saved card (CC 1111) or test card 4111 1111 1111 1111, exp 12/30, CVV 123, any name/zip. Record every purchase (what, amount displayed, amount charged, receipt). Never Close Account.
> Evidence: screenshot every price view; record exact price strings (copy text). Capture network (status + key amounts) for every purchase / plan change. ~3 s between page loads.

## Charter P1: Add Address — Canadian stores show USD
1. Open Add Address → "Non US Locations". For every Canadian store card (all pages) record the "Starting at …" text. Expected "$<n> USD/month".
2. Open a Canadian store (e.g. Toronto) to its plan selection step: record every plan price and any total shown. Expected: each plan price "… USD" (plans are totals here); any total shown "… USD".

## Charter P2: Add Address — non-Canadian stores unchanged (regression)
1. Same pages: every NON-Canadian non-US store card (Swiss, UK, etc.) → expected "$<n>/month" with NO "USD". Open one (ZEOH GmbH Zurich) plan step → no USD.
2. US states (e.g. California, Alabama, New York): cards and one store's plan step → no USD.
3. Compare: the NUMBERS for Canadian stores are identical before/after the identifier (cross-check with api list-nonus-stores cheapest price: Vancouver 15.00, Montreal 25.00).

## Charter P3: Add Address — complete purchase of a Canadian address
1. Add the cheapest plan of a Canadian store not yet subscribed (prefer Toronto, then Vancouver) and complete checkout. Record every amount on the summary/checkout step (total must be "$<n> USD") and the charged amount.
2. After success: Manage Addresses shows the new Canadian address; Billing Statements shows the charge; amount charged == amount displayed (no conversion). Download its Receipt PDF (Billing & Subscription → Billing Statements → "Receipt") and extract text with `pdftotext -layout <file> -` → record amount strings; expected total with "USD". Save the PDF under $SESSION_DIR/logs.

## Charter P4: Plan Overview
1. Open Plan Overview. For each subscription record store/address and plan price/total. Expected: Canadian subscriptions ("Canada, 21320" and any Canadian store added in P3) → "$<n> USD"; Anaheim / Enterprise → "$<n>" only.

## Charter P5: Change plan
1. From Plan Overview open Change Plan for the Canadian subscription: record all plan prices / totals (expected USD) — then do the same for a US subscription (expected no USD).
2. Complete one plan change on the Canadian subscription (to another plan; record price shown vs charged/prorated amount). Then verify Plan Overview reflects it, with USD.

## Charter P6: Responsive / mobile view
1. Repeat P1 step 1 and P4 at 375×812 and 768×1024: "USD" visible, not truncated/overlapping, no horizontal scroll. Screenshots.

## Charter P7: Accessibility / text
1. On a Canadian store card and in Plan Overview, check the "USD" is real text in the DOM (not an image / CSS pseudo-element), is in the same element as the amount or adjacent, and has no aria-hidden. Record the HTML of one price element.
