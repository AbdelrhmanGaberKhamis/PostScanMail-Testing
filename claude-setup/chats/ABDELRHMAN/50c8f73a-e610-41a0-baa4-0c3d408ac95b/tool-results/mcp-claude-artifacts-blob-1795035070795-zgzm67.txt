---
name: show-test-case-titles-in-chat
description: "Always print the full test case title list (every TC id, title, AC ids, priority) in the chat, not just a summary or a file link"
metadata:
  node_type: memory
  type: feedback
  originSessionId: 95f069d6-95fb-426f-b052-923bd4b36c61
  modified: 2026-11-18T12:06:36.254Z
---

When I present test case titles (Phase 2 titles, additions, regression cases), I print **every title in full** in the chat reply: ID, the exact `[Module][Type] check that user should …` title, covered requirement IDs and priority, grouped by type. A file link or a grouped summary is not enough. The file copy is still saved.

**Why:** On 2026-11-18, for PSM-12725, I summarized 45 titles by group and linked the file. The user answered "always show me here the test case titles".

**How to apply:** Use one table per test type in the reply, even for long lists. Then ask for approval as multiple choice (see [[questions-as-multiple-choice]]).
