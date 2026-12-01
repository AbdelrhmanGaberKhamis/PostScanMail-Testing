Target: https://managerbeta.postscanmail.com/
Type: PSM-12561 — Brand support email changed in Manager is reflected (runs ALONE, after every other spec)
env: beta

APPROVED by the tester (2026-12-01): temporarily change **brand store 6 (PostScan Mail)** Support Email and restore it right after. Original value = **me84@softxpertdev.com** (verify in Manager and by DB `SELECT support_email FROM instore WHERE id=6` before changing). Restoring it is MANDATORY even if the test fails — verify the restore by DB at the end.

## TC-08 (PSM-T38899) — updated brand support email shown after the Manager change
1. Manager (helmy) → Stores → store 6 "PostScan Mail" → Edit → note Support Email (me84@softxpertdev.com).
2. Change Support Email to **ra.brand.qa@softxpertdev.com** → Save → success message; DB shows the new value. Change ONLY that field.
3. Mailbox: log in as abdelrhman@softxpertdev.com → Settings → Registered Agent → store **1174** details → Email = **ra.brand.qa@softxpertdev.com** (no cached old value; reload the page once if needed and record whether a reload was required).
4. Store 6 details → Email = ra.brand.qa@softxpertdev.com as well.
5. Manager → store 6 → Edit → set Support Email back to **me84@softxpertdev.com** → Save; DB confirms me84@softxpertdev.com. Reopen the Mailbox store 1174 details → me84@softxpertdev.com.
