# Bug list — PSM-12485 Government Mail rename (beta)

**Bugs from the ui-check run.** Complete list: ../execu_2026-10-18_19-34-45/bugs/bug-list.md Updated 2026-10-18. Full report (online): https://claude.ai/artifact/4B9kFdJ2EfNrKYLprn53P7

| # | Severity | Title | Status | Jira | Assignee | Report |
|---|---|---|---|---|---|---|
| D27 | Medium | Government Mail icon is not the attached government building icon (different drawing and colour) | **Accepted** | Not filed | — | [D27-government-mail-icon-is-not-the-attached-government-building.md](./reports/D27-government-mail-icon-is-not-the-attached-government-building.md) |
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
