---
name: bug-error-uuid
description: "Every bug report must include the API error uuid (errors[].uuid from the failing response) and full click-by-click steps"
metadata:
  node_type: memory
  type: feedback
  originSessionId: 50c8f73a-e610-41a0-baa4-0c3d408ac95b
  modified: 2026-11-18T21:51:57.401Z
---

Always put the failing API response's error **uuid** (the `errors[].uuid` value PSM returns, e.g. `{"code":15,"msg":"Unauthorized access","uuid":"…"}`) in the bug report — in Technical Details and in the Jira description — together with the request (method, path, body) and the time (UTC). If the original run didn't capture it, reproduce the bug to get one.

**Why:** On 2026-11-18 (PSM-12725, D59) the user asked "for those bugs always add at the bug uuid" and wanted all steps to see the bug again; devs trace the uuid in the logs.

**How to apply:** Capture the uuid while executing (keep the raw response in the run's logs), then include it in every bug draft and filed issue. Steps stay click-by-click per [[after-every-execution]]. For bugs with no failing response (UI-only or a wrong 200), say so and give the request time instead.
