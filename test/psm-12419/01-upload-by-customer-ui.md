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

# 01 — Upload By Customer UI, Figma, responsiveness, mobile view
Stateless scenarios; open NO item cards (no locks needed).

## TC-01 / TC-02 (PSM-T37976, PSM-T37977) Status column + Closed pill
1. Log in as operator_admin and open /mail/upload-mail/customer.
2. Verify the header columns Mailbox | Customer | Status | (upload icon).
3. Search 29590 → row "`Nicola Tewhare" shows a red "Closed" pill in Status.
4. ui-check: image releases/R94 S1/PSM-12419 - Operator - Assign Mail Items to Closed Accounts/02_Test-Cases/figma-baselines/1965-1339_upload-by-customer.png — mode: reference — viewport: 1440x900
  - must: Status column header between Customer and the upload icon
  - must: Closed rows show a red "Closed" label on a light-red rounded pill; non-Closed rows show an empty Status

## TC-03 (PSM-T37978) Active / Suspended without label (Payment Issue: no status-3 account exists at store 101 → record that part BLOCKED, judge the rest)
1. Search 22987 → "Jamie Syed" (Suspended) Status empty.
2. Search 1000 → "Rhonda Hurd" (Active, use Load More/scroll if needed) has empty Status, "Isatu Y. Sesay" shows Closed.

## TC-07 (PSM-T37982) same status for all recipients of a mailbox
1. Search 33103 → every row of mailbox 33103 shows "Closed" (9 recipients).

## TC-08 (PSM-T37983) hover full name
1. Search 29631 → "*CALROCK* CAUSERESULT 1 PAYDAY": if shortened with "…", hovering shows the full name (tooltip/title). If the name is never shortened at 1440 px, try 1024 px; record what you see.

## TC-12 (PSM-T37987) A→Z order
1. Empty search: read the first page Customer names; verify ascending A→Z (case-insensitive) with Closed rows mixed in.
2. Search "pay": still A→Z.

## TC-13 / TC-14 (PSM-T37988, PSM-T37989) shared mailbox numbers
1. Search 10043 → recipients of accounts 1771 and 73846 both shown with mailbox 10043, all "Closed", A→Z.
2. Search 1000 → "Rhonda Hurd" (Active, no label) and "Isatu Y. Sesay" (Closed) both with mailbox 1000; overall A→Z order.

## TC-16 (PSM-T37991, Upload By Customer part) empty state
1. Search zzqx-no-match-12419 → existing empty state, no error.

## TC-55 / TC-56 (PSM-T38030, PSM-T38031) responsiveness
1. At 1920x1080 then 1366x768 then 1024x768 search 29590: columns aligned, Closed pill not cut, no overlap; at 1024 click the upload icon of the Closed row → upload form opens usable (then close it without uploading).

## TC-58 / TC-60 (PSM-T38033, PSM-T38035) mobile view 390x844
1. Resize to 390x844, open Upload By Customer, search 29590: Closed label visible (grid may scroll horizontally), nothing overlaps.
2. Search 29631 and tap the long name: full name visible?

## TC-61 (PSM-T38036) Figma
1. Back to 1440x900, search 29590.
2. ui-check: image releases/R94 S1/PSM-12419 - Operator - Assign Mail Items to Closed Accounts/02_Test-Cases/figma-baselines/1965-1339_upload-by-customer.png — mode: exact — viewport: 1440x900
