# Prestage accounts — setup run 2026-10-21 (session setup-185358-8242)

Passwords: all Mailbox/Operator accounts below use `defaults.password` from environments/prestage.json (not written here).
Prestage data note: customer emails are stored as the bare local part (e.g. `tj`, `support`), so they were set to `<local>@softxpertdev.com`. Operator names are anonymised to "Mini Me".

| Role (env key) | Old email -> New email | Manager customer id / account # | Store / address | Flags | Login check |
|---|---|---|---|---|---|
| account_owner | `tj` -> tj@softxpertdev.com | customer 377 / account 22850 (Thomas Ferguson, business "Freedom Insurance Svcs, Inc.") | Store 6 Anaheim, CA 92801 — 1950 W Corporate Way PMB 22850 | Account Holder, customer Active, plan Startup Mailroom (Monthly) | /mail/inbox OK |
| sub_user | `support` -> support@softxpertdev.com | sub-user of 377 — mailbox "Freedom Insurance Services, Inc." | same | Administrator=No, Active=Yes | /mail/inbox OK |
| admin_user | testing1@softxpertdev.com (unchanged; password reset) | sub-user of 377 — mailbox "abdelrhman1 gaber" | same | Administrator=Yes, Active=No | NOT READY — lands on /activate-user (T&C acceptance); activation not submitted |
| suspended_owner | `guyst.victor` -> guyst.victor@softxpertdev.com | customer 596879 / account 172162 (GUYCHARD St Victor, Individual) | Store 1335 Billings, MT 59105 — 848 Main St Ste 10 #242 | Suspended, owner only (no sub-mailboxes), plan Starter | /mail/inbox OK (credit-card billing banner) |
| operator_admin | anaheim-admin@softxpertdev.com (unchanged; password reset) | store 6 "PostScan Mail" operator | Store 6 | operator role "Account Owner" | operator /mail/requests/all OK |
| mailbox_user | abdelrhman@softxpertdev.com (unchanged, no edits) | "Abdelrhman Is Testing" | PMB 30677 Anaheim + Atlanta, Albuquerque, Montreal | identity-verification banner | /mail/inbox OK |

## Sub-users of account 22850 (Manage Mailboxes, as owner)
| Mailbox name | Email | Administrator | Active |
|---|---|---|---|
| Thomas Ferguson (owner) | tj@softxpertdev.com | Yes | Yes |
| Freedom Insurance Services, Inc. | support@softxpertdev.com | No | Yes |
| Molly Greene | `mollylgreene` (NOT updated) | No | Yes |
| abdelrhman1 gaber | testing1@softxpertdev.com | Yes | No |

## Not found on prestage
- testingmore@ ("testing zapier"), testingmore1@ ("testing zapier1"), connectwithno@ ("connect no zaps") — no Manager search results; not on account 22850.

## Store 6 operators (read-only listing)
Admin: PostScanMail@ (x3), mayar+1@, helmy@, rosario.diaz@, indira.mato@ — Account Owner: anaheim-admin@ — PSM Support: operator_19401@ — Operator: denize@, postalsolutionsinc@, kyle.ramirez@, ahmed.soliman@, brian.valles@, 6.1583notifications@, kris@, juan@, FabiolaC@, zitlalli@, stephanie@ (all @softxpertdev.com).
