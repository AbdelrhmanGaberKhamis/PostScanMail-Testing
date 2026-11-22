Target: https://operatorbeta.postscanmail.com/
Type: PSM-12419 Operator - Assign Mail Items to Closed Accounts (beta, Zephyr cases PSM-T37976..)
env: beta

Common facts (verified 2026-11-02):
- Login: operator_admin = anaheim-admin@softxpertdev.com (password = defaults.password). After login the Requests page /mail/requests/all opens. Close any 2FA-recommendation (Cancel) / feedback (X) popups.
- Routes: Upload By Customer = /mail/upload-mail/customer (search placeholder "Name or Mailbox"); Assign Mail = /mail/assign-mail (tabs Pending / Flagged); Returned = /mail/returned-mail; Mail Management = /mail/manage; Reports = /reports (Closed Accounts sub-menu); Customers = /customers.
- Item cards open an item popup; the recipient field is "Mailbox or Recipient Name"; results have "Load More". Opening a card LOCKS the operation; close the popup (X) to unlock. Only open the operation ids assigned to you below (find the card by its Mail ID).
- API used by the screens: GET https://ml-api-beta.maillabs.com/api/v2/service-sites/101/users-aliases?per_page=20&page=1&search=..&filter_account_status[]=1,0,2,3 ; assign = POST /api/v2/operations/actions/complete-assign {ids,user_id,user_alias_id}.
- Account statuses: -1 Inactive, 0 Closed, 1 Active, 2 Suspended (Locked), 3 Payment Issue.
- Test data (store 101): Closed 3915 "`Nicola Tewhare" mailbox 29590 (user 4194, alias 6630); Closed mailbox 33103 (account 77518, 9 recipients); two Closed accounts on mailbox 10043 (1771 "Ryan Downing", 73846 "Luxega"/"Nam Pham"); mailbox 1000 = Active 14185 "Rhonda Hurd" + Closed 19882 "Isatu Y. Sesay"; Closed & Deleted 6033 mailbox 15541; Suspended 105 "Jamie Syed" mailbox 22987; Inactive 1220 mailbox 30094; long name "*CALROCK* CAUSERESULT 1 PAYDAY" mailbox 29631; other-store Closed 600808 "Nada Rabea1" mailbox 40; recipient removed before closure "fdgdfg" mailbox 30444.
- Expected: Closed rows show a red "Closed" label (pill on Upload By Customer Status column, red text in the dropdown); Active/Suspended/Payment Issue show no label; results sorted A→Z by name regardless of status.
- Every console error / failed network call (except known noise: 404 item images, store logo/favicon, Zoho, HelpScout) is a defect. Screenshot every scenario.

# 04 — Assignment flow to a Closed account (writes on beta — allowed)
Stateful — run in order in one session. Target Closed recipient: "`Nicola Tewhare" (mailbox 29590, alias 6630).
Your operations ONLY: Pending 20810356 (Mail ID 6181299), 20810357 (6181300), 20810358 (6181301), 20810359 (6181302); Flagged 20810384; Returned 20762487 (Mail ID 6127844).
Record the Mail ID of every item you assign. Capture the network request of each Assign (method, URL, body, status, response) into your logs.

## TC-30 part 1 + TC-63 (PSM-T38005, PSM-T38038) Closed Accounts report before
1. Log in, Reports → Closed Accounts, search 29590: note "Total mail items" and "Assign after closing".
2. ui-check: image releases/R94 S1/PSM-12419 - Operator - Assign Mail Items to Closed Accounts/02_Test-Cases/figma-baselines/1965-1010_closed-accounts-report.png — mode: reference — viewport: 1440x900
  - must: columns Mailbox, Area ID, Customer, Business Name, Closing Date, Total mail items, Assign after closing, a Discard button per row, "Discard Selected (n)"
3. Do NOT click Discard.

## TC-25 (PSM-T38000) assign Pending → Closed
1. Assign Mail → Pending, open Mail ID 6181299, type 29590, select "`Nicola Tewhare" (Closed), fill Sender "QA PSM-12419" and Carrier USPS if required, click Assign.
2. Expect the existing success toast "Mail assigned successfully to `Nicola Tewhare…", the card removed, Assign Mail badge −1.

## TC-26 (PSM-T38001) assign Flagged → Closed
1. Flagged tab, open op 20810384, assign the same way → success.

## TC-27 (PSM-T38002) assign Returned → Closed
1. /mail/returned-mail, open Mail ID 6127844, assign the same way → success; Returned badge −1.

## TC-28 (PSM-T38003) account stays Closed
1. Upload By Customer search 29590 → still "Closed".

## TC-29 (PSM-T38004) normal item, no discard/recycle request
1. Requests → Discard: look for Mail IDs 6181299 / 6127844 → no discard request.
2. /mail/manage: search Mail ID 6181299 → assigned to 29590 / "`Nicola Tewhare".

## TC-30 part 2 (PSM-T38005)
1. Reports → Closed Accounts search 29590 → "Assign after closing" increased by the number of items you assigned (3 so far).

## TC-46 (PSM-T38021) double click Assign
1. Pending, open Mail ID 6181300, select the Closed recipient, double-click Assign fast → one success, exactly one assignment (check the network log: one complete-assign 200, any second one rejected "already assigned").

## TC-47 (PSM-T38022) assigned in another tab
1. Open a second tab (same session) on Assign Mail; open Mail ID 6181301 in both tabs.
2. Tab 2: assign to "Rhonda Hurd" (mailbox 1000, Active) → success.
3. Tab 1: select the Closed recipient and Assign → existing message "1 item has already been assigned." and no second assignment.

## TC-41 (PSM-T38016) failure keeps account Closed
1. Open Mail ID 6181302, select the Closed recipient. Make the assign request fail (playwright route abort on **/operations/actions/complete-assign), click Assign → existing error handling shown, item stays in Pending. Remove the route; close the popup.
2. Upload By Customer search 29590 → still "Closed".

## TC-24 (PSM-T37999) Upload By Customer to the Closed recipient
1. Upload By Customer, search 29590, click the upload icon on the "`Nicola Tewhare" row.
2. Attach test/psm-12419/envelope-sample.png, item type Envelope, fill required fields (carrier USPS, weight 1 oz), Upload. Capture the upload request (all form field NAMES, especially the customer/recipient field) and response.
3. Expect the existing success; the new item appears for mailbox 29590 (Mail Management).
