---
name: executors-on-sonnet
description: "launch every agentex qa-executor / api-executor with model \"sonnet\", never the session's Opus model"
metadata:
  node_type: memory
  type: feedback
  originSessionId: 8e086505-47eb-4be6-8d59-de933b8ac762
  modified: 2026-11-23T10:38:47.195Z
---

Always pass `model: "sonnet"` when dispatching `agentex:qa-executor` (and api-executor / mobile-qa-executor) subagents. The plugin's agent file sets no model, so they inherit the session model (Opus 5.5).

**Why:** on 2026-11-23 /usage showed agentex at 77% of usage and qa-executor subagents at 60%, and a PSM-12707 executor died on the 5-hour limit. The user chose Sonnet 5.5 for executors and set `CLAUDE_CODE_SUBAGENT_MODEL=sonnet` in PostScanMail-Testing/.claude/settings.json. AgenTeX is now enabled only in this project (off in user settings).

**How to apply:** set `model: "sonnet"` explicitly on every executor spawn, even though the env var covers it. Do not edit the plugin cache agent file, because update-agentex overwrites it. Related: [[faster-execution]], [[after-every-execution]].
