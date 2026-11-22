# usage: report_search.sh <mailbox> <label>
cd "C:/Users/Lenovo/Desktop/PostScanMail-Testing"; S=assign-03-173611-583f; SD="releases/R94/R94 S2/PSM-12707 - Operator - Closed Accounts Report and Discard — Handle Mail Assigned After Store Subscription Closing or Deactivation/04_Execution/execu_2026-11-22_17-36-11/browser-sessions/$S"
M=$1; L=$2
r=$(npx playwright-cli -s=$S snapshot 2>&1 | grep 'link "Reports"' | grep -o 'ref=[a-z0-9]*' | cut -d= -f2); npx playwright-cli -s=$S click $r >/dev/null 2>&1; sleep 3
r=$(npx playwright-cli -s=$S snapshot 2>&1 | grep 'link "Closed Accounts"' | grep -o 'ref=[a-z0-9]*' | cut -d= -f2); npx playwright-cli -s=$S click $r >/dev/null 2>&1; sleep 2
r=$(npx playwright-cli -s=$S snapshot 2>&1 | grep 'textbox "Search"' | grep -o 'ref=[a-z0-9]*' | cut -d= -f2)
npx playwright-cli -s=$S requests --clear >/dev/null 2>&1; npx playwright-cli -s=$S fill $r $M >/dev/null 2>&1
for i in $(seq 1 40); do sleep 5; o=$(npx playwright-cli -s=$S requests --filter "account-store" 2>&1 | grep "=$M&"| tail -1); if echo "$o" | grep -q "=>"; then break; fi; done
echo "$(date -u +%FT%TZ) $o" | cut -c1-60
n=$(echo "$o" | grep -o '^[0-9]*'); npx playwright-cli -s=$S response-body $n > "$SD/logs/$L.json" 2>&1; node "$SD/logs/parse.js" "$SD/logs/$L.json"
sleep 1; npx playwright-cli -s=$S screenshot --filename="$SD/screenshots/$L.png" >/dev/null 2>&1
