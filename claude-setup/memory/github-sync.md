---
name: github-sync
description: "The project syncs between the user's two PCs through a private GitHub repo with sync.ps1; .env stays out of Git"
metadata:
  node_type: memory
  type: project
  originSessionId: ec547ae6-20a0-4d87-ab1c-9cea23b2069a
  modified: 2026-11-22T21:20:39.358Z
---

Since 2026-11-22 PostScanMail-Testing is a git repo whose remote is the PRIVATE repo https://github.com/AbdelrhmanGaberKhamis/PostScanMail-Testing (branch main). This replaced the zip/handoff bundles.

- `.\sync.ps1` copies this PC's Claude memory, `qa-test-cycle` skill and settings.json into `claude-setup/`, commits, pulls with a merge, copies the merged `claude-setup/` back into ~/.claude, and pushes. `.\sync.ps1 -FirstTime` sets up a PC right after `git clone`.
- Since 2026-12-01 sync.ps1 also syncs chat history (tools/chat-sync.ps1): each PC exports its chats to `claude-setup/chats/<COMPUTERNAME>/` with .env values + token patterns replaced by [REDACTED], and imports the other PC's folder (never overwrites a local chat that is same size or longer). Local settings.json differs on purpose: this Lenovo PC keeps AgenTeX on + effort high.
- `.env`, node_modules, .playwright-cli and test/.auth are git-ignored. `.env` is copied to each PC by hand.
- Git signs in through Git Credential Manager (account AbdelrhmanGaberKhamis, already stored on the primary PC). The GitHub CLI is not installed.
- When a session starts on either PC, offer to run sync first. Run it before finishing. A pull conflict means both PCs changed the same file: show the user both versions and let them choose.

**Why:** The user works on both PCs and wants the same project on each ([[multi-device-work]]).
**How to apply:** Don't build zip bundles anymore. Use sync.ps1, and never commit .env or tokens.
