# Run report — execu_2026-10-22_12-18-42

**Prestage re-check — PSM-12097 Canadian shipment** · Full report: https://claude.ai/artifact/6ph3zzTRWtXkGMpXCRv3cp

| Check | Result |
|---|---|
| V1 Identity verification approved (Manager → customer 605627 → Identity Verification → Persona Status "Approved") | PASS — Mailbox banner gone |
| V2 Address book "QA PSM12097, 1950 W Corporate Way, Anaheim CA 92801" | PASS |
| V3 Toronto shipment total | PASS — "Shipping Cost: $14.14 USD", charged $14.14 (statement 3187938); US control "$26.25" |
| V4 Receipt + statement PDF | FAIL — "$14.14" without USD (D35 still present) |

Bug list: ../execu_2026-10-21_18-53-58/bugs/bug-list.md
