---
name: check-kb-before-psm-analysis
description: "Read the PSM knowledge base before doing gap analysis, test design, or affected-area work on PSM Jira stories"
metadata:
  node_type: memory
  type: feedback
  originSessionId: 01f9bbd8-737f-4933-9cd0-3648e9cc3aa2
  modified: 2026-11-09T11:51:40.229Z
---

Before analyzing PSM Jira stories (gap analysis, requirement gaps, test design, affected areas), read the PSM knowledge base first and ground findings in it, citing existing system behavior.

**Why:** On 2026-11-09 the user stopped a gap analysis midway and asked me to check the knowledge base and use it; the KB changed several findings (e.g. mailbox numbers are released on closure, free pickup is allowed for Closed accounts).

**How to apply:** Load [[psm-knowledge-base]] at the start of any PSM story work, and phrase gaps as "story vs. current behavior" where the KB documents that behavior.
