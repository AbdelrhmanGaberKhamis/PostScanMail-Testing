# [PSM-12485][Operator] Operator upload help tooltip still says "an official mail"

> **Status (2026-10-18):** Filed — [PSM-12499](https://softxpert.atlassian.net/browse/PSM-12499) — PSM-12499 — assignee mostafa ahmed, Caused By mostafa ahmed, priority Low, severity Low, relates to PSM-12485

## Description
In the Operator upload flow, after choosing "Government Mail", the "?" help next to "Select Image" says "Please note that an official mail image cannot be larger than 30 MB". The old term is still shown to operators. Source constant: MAIL_UPLOAD_OFFICIAL_MAIL_TOOLTIP.

Story: PSM-12485 · Severity: Low

## Steps To Reproduce
1. Open https://operatorbeta.postscanmail.com/
2. Log in as anaheim-admin@softxpertdev.com with the Operator password
3. Click "Mail" → "Upload New Mail" → "Upload By Customer"
4. Search 32924 and click the upload icon on the "Abdelrhman Is Testing" row (or use "Bulk Upload")
5. Under "1. Choose Mail Type" click "Select Item Type" and choose "Government Mail"
6. Under "3. Upload Photo" hover the "?" icon next to "Select Image"

## Expected Results
No "Official Mail" wording, e.g. "…a government mail image cannot be larger than 30 MB…".

## Actual Results
"You are permitted to upload PNG, JPEG and PDF images. Please note that an official mail image cannot be larger than 30 MB…" (Upload By Customer and Bulk Upload).

## Attachments
- [operator-193445-61f2-s19-upload-photo-tooltip-official-mail.png](../screenshots/operator-193445-61f2-s19-upload-photo-tooltip-official-mail.png)
- [operator-193445-61f2-s19-bulk-upload-tooltip-official-mail.png](../screenshots/operator-193445-61f2-s19-bulk-upload-tooltip-official-mail.png)
- [operator-193445-61f2-s19-js-chunks-official-scan.log](../screenshots/operator-193445-61f2-s19-js-chunks-official-scan.log)

## Environments
- **Environment:** Beta — Mailbox https://appbeta.postscanmail.com, Operator https://operatorbeta.postscanmail.com
- **Context:** Operator (anaheim-admin@softxpertdev.com); Mail → Upload New Mail
- **Browser:** Chromium (Playwright, headless), desktop 1440 × 900 unless stated
- **OS:** Windows 11
- **Date found:** 2026-10-18 (UTC), run execu_2026-10-18_19-34-45
