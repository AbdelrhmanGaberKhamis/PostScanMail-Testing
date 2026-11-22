# PSM-12725 – Test data plan (beta, 2026-11-18)

Rules applied: only `@softxpertdev.com` accounts; no mona/nada/"team" accounts; prefer the tester's own `abdelrhman*` / `qa.*` accounts; shared password `12345678`; new accounts only through Manager → Add Customer with **no billing**; every Developer Dashboard run needs the tester's approval.

## Accounts

| Role in the tests | Account | Login | Stores (status) | Card | Used by |
|---|---|---|---|---|---|
| **A** – single Store 6 subscription; deactivate / resubscribe cycles, Discard, plan change, avoid-storage | 814111 | Abdelrhman+12@softxpertdev.com | 6 Active | yes | TC-04–08, 10, 11, 14–17, 20, 21, 24–28, 37–40, 47 |
| **B** – Store 6 + second store; one deactivated, the other stays Active | 814110 | qa.psm12707.a2@softxpertdev.com | 6 Active, 920 Active | yes | TC-01, 03, 13, 18, 41 |
| **C** – account closed and reopened by a Manager | 814105 | qa.psm12534.a7@softxpertdev.com | 6 Active | yes | TC-09, 12, 46 |
| **I** – international store | 809453 | qa.psm12097.reg1@softxpertdev.com | 1533 (PostScan Mail, international) Active | yes | TC-22 |
| **T** – Transferred subscription | 258 | (main user of 258) | 6 / 257 / 188 Transferred (4), 251 Active | – | TC-23 (read-only check) |
| **S** – Suspended account with a Closed subscription and a second Suspended subscription | none exists | – | – | – | TC-02, TC-19 → **needs a decision (below)** |
| Roles for authorization / API | 377 | tj@ (owner), connectwithno@ (admin), mollylgreene@ (sub-user) | 6 Active | yes | TC-29, 30, 32–36 |
| Performance | 377 (large account) | tj@ | – | – | TC-44, 45 – **last, after merge to master, with approval** |

To check before use: each account's password is `12345678` (set from the Manager profile if not), and each has at least one sub-user where needed (TC-29–31: add an admin and a regular sub-user to account A through Settings → Manage Mailboxes → Add Mailbox).

## Items

Created by an Operator on Store 6 (Operator portal → Assign Mail) at the step where each test case says so: X0 (before deactivation), X1–X9 (while deactivated / after reactivation), B1/B2, C0/C1, I1. Barcodes are recorded in the execution log.

## Developer Dashboard runs (each needs approval)

- **Renew Storage**, account-scoped only (accounts A, B, C, I, S), with future dates (R + N + k days) to simulate storage days. Effect: storage charges on these test accounts only.
- **Renew Subscriptions** for account A on its next billing date (TC-25). Effect: charges account A's test card.
- **Avoid Storage** job/command for account A (TC-21).
- No all-accounts runs.

## Open decisions

1. **Account S (Suspended):** beta has no account with this shape, and making one needs failed renewals past the grace period (or a developer setting the status). Options: ask the developers to suspend account B's second store, try failing renewals on a new account, or keep TC-02 / TC-19 Blocked.
2. **Batch approval for dashboard runs:** approve the listed account-scoped runs for this execution, or approve each run one by one.
