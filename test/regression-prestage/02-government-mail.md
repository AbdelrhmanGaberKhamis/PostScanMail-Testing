Target: https://app-prestage.postscanmail.com/login
Type: Focused regression on PRESTAGE — PSM-12485 Rename "Official Mail" to "Government Mail" and update icon
env: prestage

> Detailed beta steps: test/psm-12485/01-mailbox-core.md, 02-mailbox-ops-responsive.md, 03-operator.md; Zephyr zephyr/PSM-12485_Government_Mail_Rename_Zephyr.csv. Baseline icon: test/.ui-baselines/psm-12485/government-mail-icon-jira.png.
> Prestage URLs: Mailbox https://app-prestage.postscanmail.com, Operator https://operator-prestage.postscanmail.com (upload: /mail/upload-mail/customer), API https://ml-api-prestage.maillabs.com/api/v2. Accounts: environments/prestage.json (mailbox_user abdelrhman@softxpertdev.com, operator_admin). Never print passwords.
> Stored value: weighted_envelope_type = 2 (label only changed). Beta findings to RE-VERIFY: D27 icon drawing differs from the Jira attachment (accepted, design to confirm); D28 (PSM-12499) Operator upload help tooltip still says "an official mail"; D30 "Government Mail" cut to "Government …" in Operator Quality Control list at 1024 px. Not bugs on beta: D29 (generic icon for opened/scanned copies), D32 (Operator colour #70BBFD = Figma).
> WRITES ALLOWED: if abdelrhman@ has no Government Mail item on prestage, upload ONE from the Operator (Upload New Mail → Upload By Customer → abdelrhman@ → type/classification "Government Mail") and record the mail ID.

## G1: Mailbox
1. A Government Mail item in Inbox/list: icon + tooltip "Government Mail", details header/tab label, Info "Sender" fallback; no "Official Mail" text anywhere (search page text). 1024/768/375 widths render.
## G2: Operator
1. Upload / edit dropdowns list "Government Mail"; upload help tooltip text (D28); Quality Control list label at 1440 and 1024 (D30); Assigned Mail filter option; Search Mail details. No "Official Mail" anywhere.
## G3: Icon
1. Compare the live icon (Mailbox + Operator) with the Jira baseline image (D27) — record same / different.
## G4: API
1. psm-pre-notelig: list an item of that type via the Mailbox (capture GET /items response in the browser network) → weighted_envelope_type = 2 unchanged; record any label field.
