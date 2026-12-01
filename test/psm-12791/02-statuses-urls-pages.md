Target: https://operatorbeta.postscanmail.com/
Type: PSM-12791 — all customer statuses/types, direct URLs/refresh/back, no print action on other pages
env: beta

Login as operator_admin. Read-only. Read each TC's steps/expected in PSM-12791_cases.json.

## TC-04 (PSM-T38917) — Active, Invited, Closed customers
Use the Status filter + search: Active QA Single12734 (25533), Invited QA A6PSM12534 (14913), Closed QA Close12734 (41922). On each details page record the Status and the icon count (`img.printer, img[src*="printing.png"]`) = 0. Then list the other Status filter values and open one customer per remaining status that has a QA-owned / generic account (skip Nada/Mona/Rafik/Amr/Mostafa names); if none, note it.

## TC-05 (PSM-T38918) — Individual and Business
QA Single12734 (Type Individual) and Abdelrhman Is1 Testing1 (/customers/900386, business "aa"): record Type, no icon.

## TC-08 (PSM-T38921) — refresh / back-forward / direct URL
Direct URL /customers/236217; F5; Billing → Back → Forward; then /customers/236217/print and /customers/236217?print=1 → record what each shows (Not Found / details) and that no dialog appears.

## TC-09 (PSM-T38922) — no print label action elsewhere
Customers list row actions + expanded row; Mail → Requests; Mail → Upload Mail (/upload-mail — only the "1. Label Mail Items" barcode section expected); Settings; Reports: page text contains no "Print Customer Label" on each. Record the icons present in a customer row.
