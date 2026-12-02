Target: https://operatorbeta.postscanmail.com/
Type: PSM-12791 — printer icon gone, dialog not reachable, all tabs, header layout, other actions
env: beta

Login as operator_admin. Customer: QA Single12734 (/customers/236217). Read-only. Read each TC's steps/expected in PSM-12791_cases.json.

## TC-01 (PSM-T38914) — no printer icon beside the customer name
Open via Customers → search 25533 → row. Header shows only the name. In page JS: `document.querySelectorAll('img.printer, img[src*="printing.png"]').length` must be 0 (record the value). Screenshot the header.

## TC-02 (PSM-T38915) — dialog cannot be opened
Click the name and the area right of it; Tab through the header (back link → tabs) pressing Enter on each focused header element; record `document.body.innerText.includes('Print Customer Label')` (expected false). No modal opens.

## TC-03 (PSM-T38916) — no icon on any tab
Profile, Billing, Users, Notes, Subscription → header without icon on each (screenshot each tab).

## TC-06 (PSM-T38919) — header layout
Name keeps font/size/left alignment under "< Customers"; no empty placeholder/gap/broken image right of the name; tabs + Add Recipient / Remote Login / Close Account buttons not shifted. Record the name element's computed font-size/weight and bounding box. Screenshot.

## TC-07 (PSM-T38920) — other actions still work
Account card values (Account # 236217, Name, Status, Plan…); Add Recipient → dialog opens → Cancel/close; Remote Login → new tab opens the appbeta mailbox (record URL, close the tab); Mailbox ✓ without change → stays 25533, no error; each tab loads without console/API errors. Do NOT click Close Account.
