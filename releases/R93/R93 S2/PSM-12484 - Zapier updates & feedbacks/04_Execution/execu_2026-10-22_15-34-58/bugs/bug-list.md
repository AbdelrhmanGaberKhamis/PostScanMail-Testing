# Bug list — PSM-12484 Zapier updates & feedbacks (beta)

Updated 2026-10-22. Full report (online): @@ARTIFACT@@

| # | Severity | Title | Status | Jira | Report |
|---|---|---|---|---|---|
| D21 | Low | "Zapier Connections" counter label overflows its card at 1024 px | Still present (from PSM-12361, accepted, not filed) | Not filed | [D21--zapier-connections-counter-label-overflows-its-card-at-1024.md](./reports/D21--zapier-connections-counter-label-overflows-its-card-at-1024.md) |

**Not a bug any more:** D12 "Developer API" under Integrations — required by PSM-12484 item 02.

---

# D21 · [PSM-12484][Mailbox] "Zapier Connections" counter label overflows its card at 1024 px

> **Status (2026-10-22):** Still present (from PSM-12361, accepted, not filed)

### Description
"Zapier Connections" counter label overflows its card at 1024 px.

Story: PSM-12484 · Severity: Low

### Steps To Reproduce
1. Open https://appbeta.postscanmail.com/login and log in as abdelrhman@softxpertdev.com
2. Click SETTINGS → Integrations → "Zapier" (https://appbeta.postscanmail.com/settings/integrations/zapier)
3. Resize the browser window to 1024 × 768
4. Look at the "Zapier Connections" counter card

### Expected Results
Each counter label stays inside its card.

### Actual Results
"Connections" runs about 11 px past the card's right edge (card scrollWidth 162 vs clientWidth 150). Fine at 1440, 768 and 375.

### Attachments
- [zapcount-153458-237c-z3-D21-main-1024-zapier-connections-card.png](./screenshots/zapcount-153458-237c-z3-D21-main-1024-zapier-connections-card.png)
- [zapcount-153458-237c-z3-main-abdelrhman-1024.png](./screenshots/zapcount-153458-237c-z3-main-abdelrhman-1024.png)
- [zapcount-153458-237c-z3-main-abdelrhman-1024.log](./screenshots/zapcount-153458-237c-z3-main-abdelrhman-1024.log)

### Environments
- **Environment:** Beta (https://appbeta.postscanmail.com)
- **Browser:** Chromium (Playwright, headless)
- **OS:** Windows 11
- **Date found:** 2026-10-22 (UTC)
