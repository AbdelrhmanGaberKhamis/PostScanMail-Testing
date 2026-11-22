# Test design conventions — PostScanMail

Project-specific conventions the **test-design** skill reads before designing test cases.
The project's `CLAUDE.md` rules take precedence over anything here.

## Persona

Not used. Titles follow `CLAUDE.md`: every title starts with "check that …" using "should"
phrasing — "check that user should …", "check that operator should …",
"check that the system should …". Bracket tags only when the user supplies them.

## Feature map

| Feature | Story |
|---|---|
| Integrations - Zapier | PSM-12352 |
| Integrations - Zapier - Connected Zaps | PSM-12361 |
| Mail classification - Government Mail rename | PSM-12485 |

Operator rule (user, 2026-10-14): Operators must NOT access the Zapier page or Connected Zaps (menu, page URL, Details URL), even though PSM-12361's Remote Login AC lists Operators. Managers may view them in a remote session.

## Standard setup steps

Login + navigation boilerplate, one step per row (credentials from `environments/beta.json`):

- Mailbox (Account Owner / Admin / Sub-user): open https://appbeta.postscanmail.com/mail/inbox → enter email + password → click Login → navigate to the feature.
- Operator remote login: open https://operator-beta.postscanmail.com/ → log in → find the customer account → remote-login into it → navigate to the feature.
- Manager remote login: open https://managerbeta.postscanmail.com/ → log in → find the customer account → remote-login into it → navigate to the feature.

## Languages for text checks

```
EN
```

## Project-specific condition categories

| Element | Test case title | What to check |
|---|---|---|
| Role-based access | `check that <role> should …` | Account Owner, Admin, remote Manager, remote Operator, Regular Sub-user |
| Unauthorized access | `check that the system should …` | 401 + redirect to the default page when applicable |

## Design reference

```
Story description — Figma link at the end (Mailbox Web file u3jJviqKhCntT2uNoNXRJg)
```

## Jira

```
artifactType: none — Zephyr CSV import only (no Jira writes)
```

## Output

Zephyr CSV (see CLAUDE.md): Precondition, Name, Status, Priority, Step, Test Data, Expected Result —
one step per row; Precondition/Name/Status/Priority only on a case's first row.
