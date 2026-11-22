---
name: always-test-api
description: "Every execution must also test the story's backend endpoints directly, like a senior tester (beta is a test server; any scenario allowed)"
metadata:
  node_type: memory
  type: feedback
  originSessionId: 1f91554f-5dfb-4213-92ef-ce1f2cfd07be
  modified: 2026-10-19T14:55:37.260Z
---

On every story execution, also test the API endpoints behind the feature directly, not only what the UI sends. Cover authorization (other account's id, sub-user, no token, expired token), validation, business-rule enforcement server-side, status codes (401 vs 403 vs 422) and response messages. The user said this on 2026-10-19 (PSM-12088): "i want you ALWAYS check API like a senior tester testing the endpoints".

Beta is a test server: "try any scenario it was all a testing server". Writes and negative scenarios are allowed. Still never print passwords or tokens, and keep traffic light, because ml-api-beta rate-limits (see [[postscanmail-beta-env-facts]]).

**Why:** UI-only checks missed whether the server enforces the rule (PSM-12088 eligibility looked client-side only).
**How to apply:** add API charters to each run's specs (capture the auth token from the logged-in session, then replay or modify the requests), and report API results in the online report. See [[after-every-execution]].
