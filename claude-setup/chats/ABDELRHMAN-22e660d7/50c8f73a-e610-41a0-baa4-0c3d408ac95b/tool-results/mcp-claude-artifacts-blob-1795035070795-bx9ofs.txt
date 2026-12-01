---
name: psm-knowledge-base
description: Where the PSM (PostScan Mail / ShipDesk) knowledge base lives and what it covers
metadata:
  node_type: memory
  type: reference
  originSessionId: 01f9bbd8-737f-4933-9cd0-3648e9cc3aa2
  modified: 2026-11-18T08:32:41.945Z
---

PSM knowledge base system overview: `knowledge-base/01_PSM_System_Overview.md` inside the project (copied there 2026-11-18 at the user's request; the original is still at `C:\Users\abdel\OneDrive\Desktop\01_PSM_System_Overview.md`, so the two copies can drift — prefer the project copy and ask if they differ). Evidence from branch `release/team-b-8`, read 2026-10-25. It covers user groups, apps (Mailbox web/mobile, Operator, Manager, ShipDesk), account/store-subscription/recipient model, mail lifecycle, billing, verification, scheduled jobs, and open questions. It is file 01; other module docs may exist later but were not on disk as of 2026-11-09.

`config/project.json` → `kb.baseUrl` is empty, so the `/ask-kb` skill cannot be used; read the file directly.

Facts that most often matter for story analysis:
- Store subscription statuses: Active, Suspended, Transferred, Deactivated, Unsubscribed, Closed. Account statuses: Inactive, Active, Suspended (Locked), Payment Issue (Force Card Change), Closed.
- Mailbox number is per account per store, and is released when a subscription closes.
- Free local pickup is allowed even for Closed accounts; return requires an active store subscription.
- Daily jobs (UTC) include deleting images for closed accounts (21:00) and deleting deactivated users/recipients (22:00).

Related: [[check-kb-before-psm-analysis]]
