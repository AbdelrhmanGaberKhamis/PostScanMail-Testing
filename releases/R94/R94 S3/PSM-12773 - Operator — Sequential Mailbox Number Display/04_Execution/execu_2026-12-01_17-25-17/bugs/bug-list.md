# PSM-12773 – bug list (updated execu_2026-12-01_17-25-17)

| ID | Title | Severity | Jira | Status |
|---|---|---|---|---|
| D76 | Operator Mailbox Settings page scrolls horizontally on tablet (768 px) and mobile (375 px) widths | Low | — | Draft — not filed |

## D76 – Operator Mailbox Settings page scrolls horizontally on tablet (768 px) and mobile (375 px) widths

| Field | Value |
|---|---|
| Story | PSM-12773 (dev: mostafa ahmed — Development PSM-12775) |
| Jira | Draft — not filed |

**Title:** Operator Mailbox Settings page scrolls horizontally on tablet (768 px) and mobile (375 px) widths

**Description:** On Operator → Settings → Mailbox Settings the page is wider than the viewport at tablet and mobile widths, so it scrolls sideways. The Your Address block itself stays visible. The Operator home page has no overflow at the same widths, so the cause is this page's layout wrappers (.page-container.with-side-menu / .row / .col). It may predate PSM-12773.

**Steps To Reproduce:**
1. Open https://operatorbeta.postscanmail.com/ in Chrome and log in as anaheim-admin@softxpertdev.com.
2. Open DevTools → Toggle device toolbar → set the size to 768 × 1024.
3. Click Settings in the top menu, then Mailbox Settings in the left menu (https://operatorbeta.postscanmail.com/settings/mailbox-settings).
4. Scroll the page sideways, or run document.documentElement.scrollWidth and innerWidth in the Console.
5. Change the size to 375 × 812 and repeat step 4.

**Expected Results:** The page fits the viewport width (scrollWidth ≤ innerWidth) with no horizontal scrolling, like the Operator home page.

**Actual Results:** 768 px: scrollWidth 776 vs innerWidth 768 (8 px sideways scroll). 375 px: scrollWidth 551 vs 375 (176 px). Content is not clipped.

**Attachments:** `browser-sessions/ro-ui-auth-responsive-172517-bfcf/screenshots/TC-36-tablet768.png`, `browser-sessions/ro-ui-auth-responsive-172517-bfcf/screenshots/TC-37-mobile-shown.png`

**Environments:** Beta — Operator https://operatorbeta.postscanmail.com/ (chunk 0.7ba6203b21063221.js, main.c071721f3f5694fe.js), Chrome (Playwright Chromium) 768×1024 and 375×812, 2026-12-01 15:34 UTC

**Reproducibility:** Always (2/2 widths) · **Severity:** Low · **Priority:** Low

**Related Test Case(s) / Requirement(s):** TC-36 (PSM-T38972), TC-37 (PSM-T38973) — REQ-03

**Technical Details:** No failing request (layout only). Overflowing elements: .page-container.with-side-menu, .row, .col (right edge 776 px at 768).

**Suggested Assignee / Caused By:** mostafa ahmed (assignee of PSM-12775 Development on the story) — to be confirmed by the tester.

## Questions for the tester (not bugs)
- **Q1 — Closed numbers reused after ~6 months (TC-31, TC-38):** Resolved 2026-12-01: tester accepts the ~6-month reuse (existing assignment logic); the agreed rule is updated.
- **Q2 — Released numbers first, even outside the range and in Random mode (TC-08, TC-27):** Resolved: same on prestage (live code without PSM-12773) — store 920 with only range 6000–6010 assigned released 17; in Random mode assigned released 20 → existing behaviour, OK.
- **Q3 — Manager release list (TC-06):** Resolved: beta and prestage both offer status 0 and 6 (deactivated) numbers, not status 4 (closed) → existing behaviour, OK. Beta #5 (status 6) is releasable; 29/30 (status 4) are not.

## Notes
- **Signup blocked on beta:** The customer signup page stops at the Account step with "Service is unavailable, please contact support." (POST /stores/920/crm/leads 503). Customers for TC-13/14/16/09/27 were created with Manager → Add Customer (no card): qa.psm12773.a1@ (285), a2@ (291), c1@ (295), m1@ (320 manual), rnd@ (17), x1@ (325), x2@ (24) in store 920.
- **Data changes left on beta:** Store 920: numbers 17 and 24 released (released_mailbox_numbers rows 1342/1343) and re-assigned to rnd@/x2@; 7 QA customers added. Store settings of 6, 920 and 1146 restored and verified (6: 1–2, PMB, shown, next 8; 920: 10–99 + 103–999, PMB, shown, next 335; 1146: 100–109 + 111–1000, #, hidden, next 132).
- **Prestage comparison (2026-12-01 18:36–18:40 UTC):** Prestage store 920 (Manager admin): released 17 and 20, saved range 6000–6010, then Random 4; Manager Add Customer qa.psm12773.pre1@ → 17, qa.psm12773.pre2@ → 20; store restored to Sequential 7–9 (verified 200). Log: browser-sessions/prestage-baseline/logs/prestage-q2.log.
- **Known platform behaviour:** Invalid/expired token → 404 code 12 "Invalid token" instead of 401 (accepted earlier on PSM-12088/PSM-12561). GET /stores/{id} without a token returns the public store profile (200) and rejects with_extra_details with 422 — public signup route, not this story.
- **Customer Address Format Options:** Selecting Suite/Unit as Default Address Type also ticks them under Customer Address Format Options (existing behaviour; the executor unticked them on restore).
