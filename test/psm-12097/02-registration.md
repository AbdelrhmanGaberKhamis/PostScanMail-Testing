Target: https://appbeta.postscanmail.com/
Type: Exploratory charters — PSM-12097 Mailbox: USD for Canadian stores — Registration (while selecting an address / after selecting an address)
env: beta

> STORY: monetary values related to a store whose country is CANADA show "USD" after the amount; other stores keep "$" only; amounts and financial logic unchanged.
> EXPECTED FORMAT (user): **"$10.00 USD"** ("$10 USD/month" for periods). Only TOTALS must carry USD. Scope = the story's list only; anything else is an observation.
> Registration entry: from https://appbeta.postscanmail.com/login find "Sign up" / "Create account" (or try https://appbeta.postscanmail.com/register). Record the exact URLs of: the address/store selection step (prices while selecting an address) and the plan step after selecting an address.
> Canadian stores (Non US Locations): Vancouver (Phantom Couriers, from $15), Montreal (Chasseurs Courrier, from $25), Toronto (from $10). Non-Canadian non-US: ZEOH GmbH Zurich/Baar (Switzerland), Mailbox Group Ltd, My Mailbox Services, Expat Hub, MYPOSTE — must stay "$" only.
> WRITES ALLOWED (user): complete a real registration on beta. Use email qa.psm12097.reg1@softxpertdev.com (then .reg2 if needed), name "QA PSM12097", password = the shared beta default from environments/beta.json defaults.password (never print it). Test card 4111 1111 1111 1111, exp 12/30, CVV 123. If an email/SMS code or captcha is required, report BLOCKED with the exact step (don't bypass).
> Evidence: screenshot every price view; record exact price strings. Capture network for submit/payment (status + amounts). ~3 s between loads.

## Charter G1: Registration while selecting an address — Canadian vs others
1. Open the registration address/store selection. Non US Locations: record each Canadian store price text (expected "$<n> USD/month") and each non-Canadian (expected "$<n>/month").
2. A US state list (California): record prices (no USD).

## Charter G2: Registration after selecting an address — plan prices
1. Select a Canadian store (Toronto, else Vancouver): record every plan price and any total/summary (expected "… USD").
2. Go back, select a US store and a Swiss store: plan prices without USD.

## Charter G3: Complete a Canadian registration
1. Complete registration on the Canadian store with qa.psm12097.reg1@softxpertdev.com and the test card. Record each amount on the checkout/summary (total "… USD") and the charged amount.
2. Log in as the new account (if the flow does not auto-login): Billing & Subscription → Plan Overview shows the Canadian plan with "USD"; Billing Statements → download the Receipt PDF, `pdftotext -layout <file> -`, record amounts (expected total with USD). Amount charged == amount displayed.
3. Record the new account's email, account id and store in your report.

## Charter G4: Responsive registration
1. Repeat G1 step 1 and G2 step 1 at 375×812: USD visible, not truncated, no horizontal scroll. Screenshots.
