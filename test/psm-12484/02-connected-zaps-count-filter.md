Target: https://appbeta.postscanmail.com/login
Type: Exploratory charters — PSM-12484 Zapier updates: 03 Connected Zaps total, 04 default status filter
env: beta

> STORY PSM-12484:
> 03 — "Connected Zaps" displays the TOTAL number of Zaps created under the selected mailbox, including both active and disabled Zaps; each Zap counted only once regardless of status.
> 04 — The Connected Zaps list for a specific mailbox shows only ACTIVE Zaps by default; users can change the status filter to view Disabled or All Zaps.
> Beta detail: test/psm-12361/01-list-multi.md, 02-details-abdelrhman.md, 05-devdash.md, 06-ui.md (Zapier page /settings/integrations/zapier, Details /settings/integrations/zapier/<user id>; counters "Total Zaps / Active Zaps / Disabled Zaps"). Developer dashboard: https://ml-api-beta.maillabs.com/developer-dashboard (users.dev_dashboard in environments/beta.json) shows each user's Zaps/subscriptions — use it as the source of truth for counts.
> Accounts (environments/beta.json, never print passwords): owner tj@softxpertdev.com (account 377; Zapier-connected sub-users testingmore@ "testing zapier", testingmore1@ "testing zapier1"; connectwithno@ "connect no zaps"), abdelrhman@softxpertdev.com (600811, connected). API catalogs integration/psm; capture the exact summary/list requests the page sends (they need integration_id) and compare with the UI.
> Do NOT create, enable or disable Zaps in Zapier (no Zapier login). If no mailbox has BOTH active and disabled Zaps, record it as a QUESTION and verify with what exists.

## Z1: Connected Zaps total (03)
1. As tj@: Zapier page → for each connected mailbox record "Connected Zaps" (main page) and on its Details page the Total / Active / Disabled counters. Expected: Connected Zaps = Total = Active + Disabled; no double counting.
2. Cross-check with the developer dashboard (number and status of Zaps per user) and with the API responses (summary + list with each status). Record mismatches exactly.
3. abdelrhman@ same checks (own mailbox).
## Z2: Default filter (04)
1. Open a mailbox's Details page: the Status filter defaults to "Active" and the list shows only active Zaps (count = Active counter). 
2. Switch to Disabled → only disabled; All → all (count = Total). Back to Active. Direct URL of Details keeps the Active default.
3. Mailbox with 0 active but some disabled (if any): default view shows the empty state with the hint to change the filter.
## Z3: UI
1. Counters and filter at 1440, 1024, 768, 375: labels ("Disabled Zaps"), no overflow. Note beta findings D15 (PSM-12490 "Disable Zaps" label), D21 (counter overflow at 1024) — record Fixed / Still present.
