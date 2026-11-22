cd "C:/Users/Lenovo/Desktop/PostScanMail-Testing"
D="releases/R94 S1/00_Sprint-Reports/09_Regression/Regression - Prestage (R94 S1)/execu_2026-11-05_17-26-07/browser-sessions/r4-search-172607-74bd"
S="-s=r4-search-172607-74bd"
npx playwright-cli $S fill '#searchByAlias' "$1" >/dev/null 2>&1; sleep 6
for i in 1 2 3; do if npx playwright-cli $S eval "$(cat "$D/logs/dd.txt")" 2>/dev/null | grep -q 'LOADMORE: 1'; then npx playwright-cli $S click '[role=dialog] button:has-text("Load More")' >/dev/null 2>&1; sleep 4; fi; done
npx playwright-cli $S eval "$(cat "$D/logs/dd.txt")" 2>/dev/null | grep -A1 '### Result' | tail -1 | sed 's/\n/\n/g' > "$D/logs/$2.log"; cat "$D/logs/$2.log"
