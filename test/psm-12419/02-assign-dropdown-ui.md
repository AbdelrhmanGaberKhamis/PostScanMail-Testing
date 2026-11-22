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

# 02 — Assign Mail / Returned recipient dropdown UI, Figma, responsiveness, mobile view
Stateful — run in order in one session. Do NOT click Assign anywhere in this file.
Your operations: Pending 20810378 (Mail ID 6181310) and 20810380 (6181312); Flagged 20810385; Returned 20811047 (Mail ID 6181419). Close each popup with X when done.

## TC-04 (PSM-T37979) Pending dropdown label
1. Log in, open /mail/assign-mail (Pending), open the card of Mail ID 6181310.
2. Type 29590 in "Mailbox or Recipient Name" → "`Nicola Tewhare" row shows red "Closed" text before 29590.

## TC-09 (PSM-T37984) hover in Pending dropdown
1. Type 29631 → if "*CALROCK* CAUSERESULT 1 PAYDAY" is shortened, hover shows the full name.

## TC-15 (PSM-T37990) Load More
1. Type 1 → click "Load More" → next page appended, Closed rows keep the label, A→Z continues.

## TC-62 (PSM-T38037) Figma dropdown
1. Type 221.
2. ui-check: image releases/R94 S1/PSM-12419 - Operator - Assign Mail Items to Closed Accounts/02_Test-Cases/figma-baselines/1965-1449_assign-dropdown.png — mode: reference — viewport: 1440x900
  - must: each row shows name left, red "Closed" text (Closed only) then mailbox number right-aligned
  - must: "Load More" button under the list
3. Close the popup (X).

## TC-57 (PSM-T38032) responsiveness of the dropdown
1. Open Mail ID 6181312; at 1366x768 then 1024x768 type "payday": rows show name, Closed, number without overlap; long names shortened with …; Load More reachable. Close popup.

## TC-59 (PSM-T38034) mobile view 390x844
1. Resize to 390x844, open Mail ID 6181312 again, type 29590: name, Closed and 29590 fit the width. Close popup. Resize back to 1440x900.

## TC-05 / TC-10 (PSM-T37980, PSM-T37985) Flagged tab
1. Click the Flagged tab, open operation 20810385 (the flagged card).
2. Type 29590 → Closed label shown. Type 29631 → hover full name. Close popup.

## TC-06 / TC-11 (PSM-T37981, PSM-T37986) Returned
1. Open /mail/returned-mail, open the card of Mail ID 6181419.
2. Type 29590 → Closed label shown. Type 29631 → hover full name. Close popup.

## TC-16 (PSM-T37991, dropdown part)
1. In any popup type zzqx-no-match-12419 → existing "no results" state.
