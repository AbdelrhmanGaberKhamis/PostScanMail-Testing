---
name: psm-12352-operator-no-zapier
description: "PSM-12352 requirement change (2026-10-14) — Operators must NOT access the Zapier page, even when remotely logged in"
metadata:
  node_type: memory
  type: project
  originSessionId: 1f91554f-5dfb-4213-92ef-ce1f2cfd07be
  modified: 2026-10-14T14:02:41.255Z
---

On 2026-10-14 the user updated the PSM-12352 requirement: **Operator roles must not access the Zapier page**. This applies to the menu and to direct URLs, during a remote login session. At that time the Jira description still listed Operators as allowed, so the change came from the user, not yet from the ticket text.

**Why:** a product decision passed on by the user mid-testing.
**How to apply:**
- In an Operator remote session, Zapier should be hidden from SETTINGS → Integrations. The earlier "missing Zapier" defect D11 is therefore expected behaviour.
- `/settings/integrations/zapier` must be blocked: no Zapier content and no "Connect with Zapier". If it opens, that is a bug.
- Managers and Account Owners/Admins are unchanged unless the user says otherwise.
- Remind the user to update the Jira description if it still lists Operators.

Related: [[after-every-execution]], [[postscanmail-beta-env-facts]].
