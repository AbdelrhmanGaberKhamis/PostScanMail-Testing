---
name: show-test-case-titles-in-chat
description: "Always print the full test case title list (every TC id, title, AC ids, priority) in the chat, not just a summary or a file link"
metadata:
  node_type: memory
  type: feedback
  originSessionId: 50c8f73a-e610-41a0-baa4-0c3d408ac95b
  modified: 2026-11-18T20:56:20.856Z
---

When presenting test case titles (Phase 2 titles, additions, regression cases), print **every title in full** in the chat reply: ID, the exact `[Module][Type] check that user should …` title, covered requirement IDs and priority, grouped by type. A file link or grouped summary is not enough; the file copy is still saved.

**Why:** On 2026-11-18 (secondary PC, PSM-12725) I summarized 45 titles by group and linked the file; the user answered "always show me here the test case titles".

**How to apply:** One table per test type in the reply, even for long lists, then ask for approval as multiple choice ([[choosable-questions]]). This is an exception to [[results-only-replies]] — titles are the result.
