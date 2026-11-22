Target: https://operatorbeta.postscanmail.com/
Type: PSM-12419 completion run — operator roles (beta; creating a QA operator is allowed in this run)
env: beta

# 07 — Operator roles (TC-52 PSM-T38027, TC-53 PSM-T38028)
Facts: operator_admin = anaheim-admin@softxpertdev.com (store service site 101). Settings → Operators lists accounts with Role only (Account Owner / Admin / Operator); the Edit form has First Name, Last Name, Email, Role. Closed recipient: "`Nicola Tewhare" mailbox 29590. Your pending operation ONLY: 20810363 (item 6181306). The popup "Mail ID" shows the barcode, not the item id.

## Data prep
1. Log in as operator_admin → Settings → Operators → add a new operator: First "QA", Last "PSM12419", Email qa.psm12419.op@softxpertdev.com, Role "Operator", password 12345678 if the form asks for one. Record exactly what the form asks for and what happens (invite email vs password).
2. If the new operator cannot log in because no password can be set, mark TC-53 BLOCKED with that exact reason.

## TC-53 regular operator can assign to a Closed recipient without extra permission
1. Log in as qa.psm12419.op@softxpertdev.com (password 12345678).
2. Verify the left menu shows Upload New Mail and Assign Mail.
3. Upload By Customer: search 29590 → "Closed" label visible.
4. Assign Mail → Pending: open operation 20810363, search 29590, select "`Nicola Tewhare", carrier USPS, click Assign → existing success toast; no permission error. Capture the complete-assign request/response.

## TC-52 upload/assign access is controlled by existing permissions
1. As operator_admin, inspect every role option in the Add/Edit Operator form and any permission/settings page for operators (Settings → Operators, Settings → Advanced). Record whether ANY role or setting removes Upload New Mail / Assign Mail.
2. Compare the menus of the Operator-role account (step TC-53) with the Admin account: list what differs.
3. Verdict: PASS if the existing role control is unchanged and applies the same way to Closed recipients; if no role/setting can restrict upload/assign at all, report "NOT APPLICABLE — no such permission exists" with evidence.
