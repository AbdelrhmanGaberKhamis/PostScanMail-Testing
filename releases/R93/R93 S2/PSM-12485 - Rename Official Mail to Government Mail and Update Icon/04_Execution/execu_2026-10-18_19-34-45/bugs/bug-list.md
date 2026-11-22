# Bug list — PSM-12485 Government Mail rename (beta)

**All bugs from the PSM-12485 runs, with their latest status.** Updated 2026-10-18. Full report (online): https://claude.ai/artifact/4B9kFdJ2EfNrKYLprn53P7

| # | Severity | Title | Status | Jira | Assignee | Report |
|---|---|---|---|---|---|---|
| D27 | Medium | Government Mail icon is not the attached government building icon (different drawing and colour) | **Accepted** | Not filed | — | [D27-government-mail-icon-is-not-the-attached-government-building.md](./reports/D27-government-mail-icon-is-not-the-attached-government-building.md) |
| D28 | Low | Operator upload help tooltip still says "an official mail" | **Filed** | [PSM-12499](https://softxpert.atlassian.net/browse/PSM-12499) | mostafa ahmed | [D28-operator-upload-help-tooltip-still-says-an-official-mail.md](./reports/D28-operator-upload-help-tooltip-still-says-an-official-mail.md) |
| D29 | Low | Shipped or picked-up Government Mail items show a generic document icon while labelled "Government Mail" | **Not a bug** | Not filed | — | [D29-shipped-or-picked-up-government-mail-items-show-a-generic-do.md](./reports/D29-shipped-or-picked-up-government-mail-items-show-a-generic-do.md) |
| D30 | Low | "Government Mail" is cut to "Government …" in the Operator Quality Control list at 1024 px, with no tooltip | **Accepted** | Not filed | — | [D30-government-mail-is-cut-to-government-in-the-operator-quality.md](./reports/D30-government-mail-is-cut-to-government-in-the-operator-quality.md) |
| D32 | Low | Government Mail icon colour differs between Mailbox and Operator | **Not a bug** | Not filed | — | [D32-government-mail-icon-colour-differs-between-mailbox-and-oper.md](./reports/D32-government-mail-icon-colour-differs-between-mailbox-and-oper.md) |

---

# D27 · [PSM-12485][Icon] Government Mail icon is not the attached government building icon (different drawing and colour)

> **Status (2026-10-18):** Accepted — Open — design to confirm the source of truth: the Operator Figma design sheet shows the same classical-column drawing that is live; only the Jira attachment differs

### Description
PSM-12485 says the Government Mail classification uses the attached government building icon ("image (102).png"). The live icon in Mailbox and Operator is a different drawing: 3 classical columns with capitals and bases, a wide overhanging pediment and a two-step base, in blue. The attachment shows 4 plain column bars, a small pediment and a single rounded base, in black. The concept (government building) matches. Design should confirm whether the attachment or the Figma design is the source of truth; the Figma comparison is blocked by a Figma rate limit at test time.

Story: PSM-12485 · Severity: Medium

### Steps To Reproduce
1. Open https://appbeta.postscanmail.com/login
2. Enter Email abdelrhman@softxpertdev.com and the Mailbox password, then click "Log in"
3. If the "Account Security" (2FA) popup appears click "Cancel"; if "Share Your Feedback" appears close it with X
4. Open the "TEST" folder (https://appbeta.postscanmail.com/mail/610327) or Inbox page 7
5. Look at the classification icon on a Government Mail row (e.g. Mail ID 858248 or 100509) and zoom in (Ctrl +)
6. Open https://appbeta.postscanmail.com/assets/images/icons/items/government-mail.svg in a new tab
7. Compare it with the attachment "image (102).png" on PSM-12485
8. Repeat with the Operator asset https://operatorbeta.postscanmail.com/assets/img/icons/government-mail.svg

### Expected Results
The icon is the attached government building icon: 4 plain columns, small pediment, single rounded base, dark colour (or as confirmed by design).

### Actual Results
A different building icon: 3 classical columns, wide pediment, stepped base, blue (Mailbox) / light blue (Operator).

### Attachments
- [uicheck-202146-9db8-icon-ui-check-baseline.png](./screenshots/uicheck-202146-9db8-icon-ui-check-baseline.png)
- [uicheck-202146-9db8-icon-mailbox-closed-8x-actual.png](./screenshots/uicheck-202146-9db8-icon-mailbox-closed-8x-actual.png)
- [uicheck-202146-9db8-icon-operator-closed-8x-actual.png](./screenshots/uicheck-202146-9db8-icon-operator-closed-8x-actual.png)
- [uicheck-202146-9db8-icon-closed-in-row-actual.png](./screenshots/uicheck-202146-9db8-icon-closed-in-row-actual.png)

### Environments
- **Environment:** Beta — Mailbox https://appbeta.postscanmail.com, Operator https://operatorbeta.postscanmail.com
- **Context:** Mailbox (abdelrhman@softxpertdev.com) and Operator (anaheim-admin@); icon assets government-mail.svg
- **Browser:** Chromium (Playwright, headless), desktop 1440 × 900 unless stated
- **OS:** Windows 11
- **Date found:** 2026-10-18 (UTC), run execu_2026-10-18_19-34-45 / ui-check execu_2026-10-18_20-21-46

---

# D28 · [PSM-12485][Operator] Operator upload help tooltip still says "an official mail"

> **Status (2026-10-18):** Filed — [PSM-12499](https://softxpert.atlassian.net/browse/PSM-12499) — PSM-12499 — assignee mostafa ahmed, Caused By mostafa ahmed, priority Low, severity Low, relates to PSM-12485

### Description
In the Operator upload flow, after choosing "Government Mail", the "?" help next to "Select Image" says "Please note that an official mail image cannot be larger than 30 MB". The old term is still shown to operators. Source constant: MAIL_UPLOAD_OFFICIAL_MAIL_TOOLTIP.

Story: PSM-12485 · Severity: Low

### Steps To Reproduce
1. Open https://operatorbeta.postscanmail.com/
2. Log in as anaheim-admin@softxpertdev.com with the Operator password
3. Click "Mail" → "Upload New Mail" → "Upload By Customer"
4. Search 32924 and click the upload icon on the "Abdelrhman Is Testing" row (or use "Bulk Upload")
5. Under "1. Choose Mail Type" click "Select Item Type" and choose "Government Mail"
6. Under "3. Upload Photo" hover the "?" icon next to "Select Image"

### Expected Results
No "Official Mail" wording, e.g. "…a government mail image cannot be larger than 30 MB…".

### Actual Results
"You are permitted to upload PNG, JPEG and PDF images. Please note that an official mail image cannot be larger than 30 MB…" (Upload By Customer and Bulk Upload).

### Attachments
- [operator-193445-61f2-s19-upload-photo-tooltip-official-mail.png](./screenshots/operator-193445-61f2-s19-upload-photo-tooltip-official-mail.png)
- [operator-193445-61f2-s19-bulk-upload-tooltip-official-mail.png](./screenshots/operator-193445-61f2-s19-bulk-upload-tooltip-official-mail.png)
- [operator-193445-61f2-s19-js-chunks-official-scan.log](./screenshots/operator-193445-61f2-s19-js-chunks-official-scan.log)

### Environments
- **Environment:** Beta — Mailbox https://appbeta.postscanmail.com, Operator https://operatorbeta.postscanmail.com
- **Context:** Operator (anaheim-admin@softxpertdev.com); Mail → Upload New Mail
- **Browser:** Chromium (Playwright, headless), desktop 1440 × 900 unless stated
- **OS:** Windows 11
- **Date found:** 2026-10-18 (UTC), run execu_2026-10-18_19-34-45

---

# D29 · [PSM-12485][Icon] Shipped or picked-up Government Mail items show a generic document icon while labelled "Government Mail"

> **Status (2026-10-18):** Not a bug — Existing pattern: opened and scanned copies use this icon (user, 2026-10-18)

### Description
Government Mail items with status Shipment Complete or Pickup Complete show the generic blue document icon (envelope-scanned.png) in All Mail Items, Scan Archive and the details header, while the tooltip and label say "Government Mail". Service of Process items behave the same, so this may be an existing pattern — PO to confirm whether the new icon should be kept for these statuses.

Story: PSM-12485 · Severity: Low

### Steps To Reproduce
1. Open https://appbeta.postscanmail.com/login
2. Enter Email abdelrhman@softxpertdev.com and the Mailbox password, then click "Log in"
3. If the "Account Security" (2FA) popup appears click "Cancel"; if "Share Your Feedback" appears close it with X
4. Click "All Mail Items" and go to page 6
5. Find Mail ID 857574 (Shipment Complete) and 857572 (Pickup Complete)
6. Hover the item-type icon
7. Click "Scan Archive" and open 857574

### Expected Results
The government building icon (outline or opened), matching the "Government Mail" label.

### Actual Results
Generic document icon (envelope-scanned.png) with tooltip "Government Mail".

### Attachments
- [mbcore-193445-61f2-s7-crop-allmail-row-857574.png](./screenshots/mbcore-193445-61f2-s7-crop-allmail-row-857574.png)
- [mbcore-193445-61f2-s7-crop-allmail-row-857572.png](./screenshots/mbcore-193445-61f2-s7-crop-allmail-row-857572.png)
- [mbcore-193445-61f2-s6-scan-archive-details-857574.png](./screenshots/mbcore-193445-61f2-s6-scan-archive-details-857574.png)

### Environments
- **Environment:** Beta — Mailbox https://appbeta.postscanmail.com, Operator https://operatorbeta.postscanmail.com
- **Context:** Mailbox abdelrhman@softxpertdev.com
- **Browser:** Chromium (Playwright, headless), desktop 1440 × 900 unless stated
- **OS:** Windows 11
- **Date found:** 2026-10-18 (UTC), run execu_2026-10-18_19-34-45

---

# D30 · [PSM-12485][Operator layout] "Government Mail" is cut to "Government …" in the Operator Quality Control list at 1024 px, with no tooltip

> **Status (2026-10-18):** Accepted — Open

### Description
The longer name no longer fits the Item Type column at tablet width. "Official Mail" (62 px) fitted the 84 px cell; "Government Mail" (91 px) is cut with an ellipsis and there is no tooltip to read it.

Story: PSM-12485 · Severity: Low

### Steps To Reproduce
1. Set the browser window to 1024 × 768
2. Open https://operatorbeta.postscanmail.com/
3. Log in as anaheim-admin@softxpertdev.com with the Operator password
4. Click "Mail" → "Quality Control"
5. Search 857571 (or 858248)
6. Look at the "Item Type" column and hover the cell

### Expected Results
The full label is visible, or a tooltip shows it.

### Actual Results
"Government …" with no tooltip.

### Attachments
- [operator-193445-61f2-s27-1024x768-qc-list-government-mail.png](./screenshots/operator-193445-61f2-s27-1024x768-qc-list-government-mail.png)
- [operator-193445-61f2-s27-1024x768-qc-list-hover-no-tooltip.png](./screenshots/operator-193445-61f2-s27-1024x768-qc-list-hover-no-tooltip.png)

### Environments
- **Environment:** Beta — Mailbox https://appbeta.postscanmail.com, Operator https://operatorbeta.postscanmail.com
- **Context:** Operator, 1024 × 768
- **Browser:** Chromium (Playwright, headless), desktop 1440 × 900 unless stated
- **OS:** Windows 11
- **Date found:** 2026-10-18 (UTC), run execu_2026-10-18_19-34-45

---

# D32 · [PSM-12485][Icon] Government Mail icon colour differs between Mailbox and Operator

> **Status (2026-10-18):** Not a bug — Operator colour #70BBFD matches the Operator Figma design sheet exactly; Mailbox #3A93CC matches the other Mailbox item icons

### Description
The story asks for the name and icon to be consistent wherever the classification appears. The Mailbox government icon is mid blue; the Operator icon (same drawing) is a lighter blue, also lighter than the Operator Service of Process icon.

Story: PSM-12485 · Severity: Low

### Steps To Reproduce
1. Open https://appbeta.postscanmail.com/assets/images/icons/items/government-mail.svg
2. Open https://operatorbeta.postscanmail.com/assets/img/icons/government-mail.svg
3. Compare the colours side by side

### Expected Results
Same colour in both apps (per design).

### Actual Results
Mailbox mid blue vs Operator light blue.

### Attachments
- [uicheck-202146-9db8-icon-mailbox-closed-8x-actual.png](./screenshots/uicheck-202146-9db8-icon-mailbox-closed-8x-actual.png)
- [uicheck-202146-9db8-icon-operator-closed-8x-actual.png](./screenshots/uicheck-202146-9db8-icon-operator-closed-8x-actual.png)

### Environments
- **Environment:** Beta — Mailbox https://appbeta.postscanmail.com, Operator https://operatorbeta.postscanmail.com
- **Context:** Mailbox and Operator icon assets
- **Browser:** Chromium (Playwright, headless), desktop 1440 × 900 unless stated
- **OS:** Windows 11
- **Date found:** 2026-10-18 (UTC), run execu_2026-10-18_19-34-45 / ui-check execu_2026-10-18_20-21-46
