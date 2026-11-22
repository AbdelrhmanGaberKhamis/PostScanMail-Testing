Target: https://operatorbeta.postscanmail.com/
Type: PSM-12419 recipient-types run — assign to Closed account 809453, owner user "Main" (beta)
env: beta

# 11-Main — recipients assigned to user "Main" on Closed account 809453 (mailbox 16, Toronto site 1634)

Facts:
- Operator: toronto-admin@softxpertdev.com / 12345678 (Toronto store, service site 1634). Do NOT use anaheim-admin (other store).
- Account 809453 was Closed (close only, info kept) by the setup run. Owner users: Main = QA PSM12097 (qa.psm12097.reg1@softxpertdev.com), SubReg = QA12419 SubReg (regular sub-user), SubAdm = QA12419 SubAdm (admin sub-user).
- Your 4 recipients (owner user "Main") and the Pending item (barcode / Mail ID) reserved for each — use ONLY these items, other executors use other barcodes:
| # | Recipient (search text) | Type | Pending item barcode |
|---|---|---|---|
| 1 | QA12419 Biz Main LLC | Business recipient | 100225 |
| 2 | QA12419 IndivMain | Individual — Individual | 100226 |
| 3 | QA12419 EmpMain | Individual — Employee | 100227 |
| 4 | QA12419 ChildMain | Individual — Child under 18 | 100228 |

## Steps (repeat for each row; record each row as its own result RMain-1 … RMain-4)
1. Log in at https://operatorbeta.postscanmail.com/ as toronto-admin@softxpertdev.com (once).
2. Go to Upload New Mail → Upload By Customer (https://operatorbeta.postscanmail.com/mail/upload-by-customer), type the recipient search text: the recipient must be listed with mailbox 16 and a red "Closed" label in the Status column. Screenshot. (Do not upload anything.)
3. Go to Assign Mail (https://operatorbeta.postscanmail.com/mail/assign-mail) → Pending, find the card with the row's barcode / Mail ID (use the page search/filter or scroll; if the reserved card is missing, record it and use the next spare from 100237–100240 only after noting which one), click it.
4. In "Mailbox or Recipient Name" type the recipient search text: the recipient appears once, with mailbox 16 and the red "Closed" label. Screenshot the dropdown.
5. Select it, choose Carrier "USPS", click "Assign". Expected: success toast "Mail assigned to <name> - 16." (or the app's normal success toast); the card leaves Pending. Screenshot the toast.
6. Record per row: recipient found in Upload By Customer (yes/no, label), found in Assign dropdown (yes/no, label, mailbox), assign result (toast text), barcode used, time (UTC).
Verdict per row: PASS if listed with "Closed" in both places and assignment succeeded; FAIL otherwise (with what happened); BLOCKED if the recipient does not exist.
