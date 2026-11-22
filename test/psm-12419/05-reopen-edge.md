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

# 05 — Reopen edge cases (writes on beta — allowed)
Stateful — run in order in one session. Use Closed account 2670 "??Sammy Dean" / "SD Consultants Corporation", mailbox 17167 (user 2976). Do NOT use account 3915.
Your operations ONLY: Pending 20810360 (Mail ID 6181303), 20810361 (Mail ID 6181304).
Manager: https://managerbeta.postscanmail.com/ handle manager_super_admin (username helmy; password from the environment user entry / defaults).

## TC-42 part 1 (PSM-T38017) assign while Closed
1. Log in as operator_admin. Pending: open Mail ID 6181304, search 17167, select "??Sammy Dean" (Closed), Assign → success. Note the Mail ID.

## TC-39 (PSM-T38014) reopened between search and assign
1. Pending: open Mail ID 6181303, search 17167, select "??Sammy Dean" (Closed). Do NOT click Assign yet.
2. In a second tab: Customers → search 17167 → open the customer → Reopen (follow the existing reopen flow; if it needs a card/payment you cannot complete, stop and mark TC-39 and TC-42 BLOCKED with the exact message).
3. Back in tab 1 click Assign → expected success. Record the toast and the network response.

## TC-42 part 2 (PSM-T38017) item visible after reopen
1. In Manager (helmy) open account 2670 → note the owner email/username. If there is no usable password, set the owner password to 12345678 with the existing Manager action (beta test data rule).
2. Log in to the Mailbox https://appbeta.postscanmail.com/login as that owner → the Inbox shows Mail ID 6181304 (assigned while Closed) in the same Inbox folder as other new mail.
3. Record account 2670's status in Manager after reopen.

## Not executable in this run (record each as BLOCKED with the reason)
- TC-31 (PSM-T38006) New Mail email: no readable inbox for a Closed test account.
- TC-32 (PSM-T38007) no push / in-app: no device logged in as a Closed account owner.
- TC-37 (PSM-T38012) Active account with only the store-101 mailbox closed: none on beta; creating it closes a store subscription (irreversible) — not done in an autonomous run.
- TC-40 (PSM-T38015) Closed & Deleted between search and assign: needs Manager "delete account info" (irreversible) — not done in an autonomous run.
