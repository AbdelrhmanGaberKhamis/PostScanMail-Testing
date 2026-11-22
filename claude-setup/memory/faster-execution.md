---
name: faster-execution
description: "User repeatedly asks for faster test execution — split into more, smaller parallel executors, publish early, avoid idle waits"
metadata:
  node_type: memory
  type: feedback
  originSessionId: 1f91554f-5dfb-4213-92ef-ce1f2cfd07be
  modified: 2026-10-22T12:57:37.047Z
---

The user asked to go faster: "be faster please" (2026-10-20), "i need faster execution" (2026-10-22).

**Why:** single executors took 13–25 minutes, waits on setup accounts burned ~15 minutes, and report building came only after everything finished.

**How to apply:**
- Split specs into more, smaller parallel executors (one per AC group, about 5 minutes each).
- Prepare accounts and test data before dispatching, so no executor waits on another.
- Give executors exact URLs, IDs and API calls up front (from recon or memory), so they don't explore.
- Prefer API checks over UI clicks where the AC allows it.
- Publish the report as soon as the first results land, then update it at the same URL.
- Keep relay messages short.

See [[after-every-execution]] and [[always-test-api]].

- Reserve Pending items for UI executors only from items with no earlier history (never items reused by API tests): items that were assigned/recycled before and got a new status-57 op do NOT show in the Operator Pending list (2026-11-04, PSM-12419 barcodes 858370–858379). Check the live Pending list (GET /service-sites/<site>/operations?status_ids[]=57) before reserving.
