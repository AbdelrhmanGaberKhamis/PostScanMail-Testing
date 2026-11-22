Target: https://appbeta.postscanmail.com/login
Type: PSM-12534 regression of other closure types — TC-32, 28
env: beta

# 08 — ta5 self-closure + pre-release closed account

## TC-32 (PSM-T38303) customer self-closure keeps the current behaviour
ta5 = qa.psm12534.a5@softxpertdev.com, account 814104, mailbox 17926, items 859126, 859127 (no requests).
1. api: psm12534-op_ana.item-by-barcode 859126, 859127 → baseline.
2. Log in to Mailbox as ta5 → Settings → find "Close Account" (account settings) → confirm the closure (follow the flow; no payment). Record the texts.
3. item-by-barcode 859126 / 859127 → record what the closure did. The pre-story behaviour is that the system creates Recycle/Discard requests. PASS if the self-closure still behaves that way; the story does not change customer self-closure.

## TC-28 (PSM-T38299) account closed before the release
1. api: psm12534-op_ana.item-by-barcode for 857598, 858362, 858363, 858364, 858367, 858370 (account 814090, closed 2026-11-10 with the old behaviour) → their Recycle operations (operation_id 10, created 2026-11-10) still exist with the same status (12): nothing was migrated or undone.
