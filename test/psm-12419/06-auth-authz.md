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

# 06 — Authentication / Authorization (browser)
Your operation ONLY: Pending 20810362 (Mail ID 6181305). It must stay UNASSIGNED.

## TC-48 / TC-49 (PSM-T38023, PSM-T38024) no session
1. In a fresh context (no login) open https://operatorbeta.postscanmail.com/mail/upload-mail/customer → login page, no recipient data. Same for https://operatorbeta.postscanmail.com/mail/assign-mail.
2. Log in → both pages open. Log out (user menu) → open both URLs again → login page.

## TC-50 (PSM-T38025) session expires with the popup open
1. Log in, Pending, open Mail ID 6181305, search 29590, select the Closed recipient.
2. Invalidate the session: remove the auth token from localStorage (inspect the keys, e.g. auth_token / token) or log out in a second tab of the same session.
3. Click Assign → expect rejection (401) and redirect to login; after logging in again Mail ID 6181305 is still Pending. Record the actual status code and UI.

## TC-51 (PSM-T38026) logout + Back
1. Log in, Upload By Customer, search 29590 (Closed row shown). Log out, press browser Back → the login page stays, no data, no successful API call.

## TC-52 / TC-53 (PSM-T38027, PSM-T38028) permissions
1. As operator_admin open Settings → Operators: list the existing operators of this store with their role/permissions (read only — do NOT create or edit operators).
2. If a non-admin operator without upload/assign permission exists AND its password is known (12345678 on beta), log in as it and verify Upload New Mail / Assign Mail are not available (TC-52). If a regular operator with upload/assign exists, verify it can find and select the Closed recipient 29590 (do not assign) (TC-53). Otherwise mark them BLOCKED: "no suitable operator account; creating one is not allowed in an autonomous run".
