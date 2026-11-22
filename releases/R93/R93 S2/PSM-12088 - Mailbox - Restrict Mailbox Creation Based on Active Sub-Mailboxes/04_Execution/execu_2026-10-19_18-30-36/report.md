# Run report — execu_2026-10-19_18-30-36

**PSM-12088 run 3 — re-checks** · beta · 15:30–15:44 UTC

**Full execution report (online, all charters):** https://claude.ai/artifact/FNKkyWmdLw2qMXVJxoGKQi
- Bug list: [bugs/bug-list.md](./bugs/bug-list.md)

## Re-checks
| Check | Result |
|---|---|
| HTML in mailbox name | `<b>QA</b>` renders bold in Manage Mailboxes (known, logged before). `<img onerror>` and `<a href>` payloads → 422 "The first name format is invalid"; no script ran. |
| Token origin (R7) | Operator remote token claims "original_provider": "operators" (original_sub 188); Manager token "original_provider": "admins" — R7 really used an Operator session. |
| R7 reproduced | Operator remote token → POST /accounts/377/users → 200, qa.psm12088.r7c@ (801695) created — D34 (PSM-12504) |

Evidence: browser-sessions/xcheck-183036-821c/logs (x-create.log, x-dom.log, x-token-claims.log, x-op-1-me.log, x-op-2-create-user-377.log) and screenshots (x-a11-bold-name-row.png, x-op-created-mailboxes-r7b-r7c.png).
