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

# 03 — Search functional + exclusions + other store
Do NOT click Assign. Your operations for popups: Pending 20810382 (Mail ID 6181314), Flagged 20810386, Returned 20811048 (Mail ID 6181420). Close each popup with X.

## TC-17 / TC-18 (PSM-T37992, PSM-T37993) Upload By Customer search
1. Log in; Upload By Customer: search "Tewhare" → "`Nicola Tewhare" 29590 Closed; search 29590 → same.
## TC-19 / TC-20 (PSM-T37994, PSM-T37995) Pending search
1. Open Mail ID 6181314 popup: type "Tewhare" then 29590 → Closed recipient listed.
## TC-21 (PSM-T37996) Flagged search
1. Flagged tab, open op 20810386: "Tewhare" and 29590 → Closed recipient listed.
## TC-22 (PSM-T37997) Returned search
1. Returned, open Mail ID 6181420: "Tewhare" and 29590 → listed.
## TC-23 (PSM-T37998) partial / case-insensitive
1. Upload By Customer: "tewh", "TEWHARE", "2959" → 29590 Closed included.
## TC-33 (PSM-T38008) Closed & Deleted hidden
1. Search 15541 on Upload By Customer and in the Pending popup → account 6033 never listed.
## TC-34 (PSM-T38009) Inactive hidden
1. Search 30094 → account 1220 not listed (both screens).
## TC-35 (PSM-T38010) Payment Issue → BLOCKED (no status-3 account at store 101 on beta).
## TC-36 (PSM-T38011, search part only) Active & Suspended unchanged
1. Search 22987 (Suspended "Jamie Syed") and 1000 ("Rhonda Hurd" Active) → listed without labels, selectable in the Pending popup (select, do not Assign).
## TC-38 (PSM-T38013) removed recipient hidden
1. Search "fdgdfg" and mailbox 30444 → recipient "fdgdfg" (removed before closure) not listed.
## TC-43 (PSM-T38018) Bulk Upload unchanged
1. Upload New Mail → Bulk Upload tab: any recipient lookup with 29590 → no Closed recipient / no new Closed label. Do not upload.
## TC-44 (PSM-T38019) Mail Management / Search Mail unchanged
1. /mail/manage: use the customer/recipient filter with 29590 → record behavior; no "Closed" label from this story.
## TC-45 (PSM-T38020) Customers list unchanged
1. /customers search 29590 → record behavior (closed customers may already be listed there; just no new Status label from this story).
## TC-54 (PSM-T38029) other store hidden
1. Search 40 and "Nada Rabea1" on Upload By Customer and in the Pending popup → account 600808 (store 1022) not listed.
