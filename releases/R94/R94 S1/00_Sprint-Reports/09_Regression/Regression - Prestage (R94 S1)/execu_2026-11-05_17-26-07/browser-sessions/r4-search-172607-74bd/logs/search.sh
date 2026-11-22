# usage: search.sh <term> <logname>
cd "C:/Users/Lenovo/Desktop/PostScanMail-Testing"
D="releases/R94 S1/00_Sprint-Reports/09_Regression/Regression - Prestage (R94 S1)/execu_2026-11-05_17-26-07/browser-sessions/r4-search-172607-74bd"
npx playwright-cli -s=r4-search-172607-74bd fill 'input[placeholder="Name or Mailbox"]' "$1" >/dev/null 2>&1
npx playwright-cli -s=r4-search-172607-74bd run-code --filename="$D/logs/grid-rows.js" 2>/dev/null | grep -A1 '### Result' | tail -1 | sed 's/\n/\n/g' > "$D/logs/$2.log"
cat "$D/logs/$2.log"
