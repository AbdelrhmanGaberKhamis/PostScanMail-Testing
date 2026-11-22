Target: https://operatorbeta.postscanmail.com/
Type: PSM-12437 responsiveness + mobile view (Zephyr PSM-T38242..45)
env: beta

# 08 — Responsiveness and mobile view (read-only; open the Discard dialog only on 20666 and always Cancel)
Log in as operator_admin, open Reports → Closed Accounts. Screenshot each viewport.

## TC-39 (PSM-T38242) 1366 and 1024 px
1. Resize to 1366x768: all columns incl. "New Items After Closing" and the Discard button visible, no overlapping text.
2. Resize to 1024x768: grid readable, no overlapping headers/values; if it scrolls horizontally the new column stays reachable.

## TC-40 (PSM-T38243) tablet 768 px
1. Resize to 768x1024: tablet/mobile layout; the New Items After Closing value is visible for every account.
2. Search 20666, click its Discard → dialog opens; Cancel → closes, nothing discarded.

## TC-41 (PSM-T38244) mobile 375 px
1. Resize to 375x667: account cards (mobile layout).
2. Search 20666 → card shows the label "New Items After Closing" = 11 and "Total mail items" = 16 (record the exact mobile labels).
3. Search 22446 → "New Items After Closing" 0 in grey.

## TC-42 (PSM-T38245) mobile sort + Discard
1. At 375x667 clear the search, use the mobile sort control (if any) to sort by New Items After Closing → cards re-ordered highest first. If the mobile layout has no sort control, record that (compare with how other columns sort on mobile).
2. Search 20666, tap Discard → dialog fits the screen; Cancel → closes, nothing discarded.
