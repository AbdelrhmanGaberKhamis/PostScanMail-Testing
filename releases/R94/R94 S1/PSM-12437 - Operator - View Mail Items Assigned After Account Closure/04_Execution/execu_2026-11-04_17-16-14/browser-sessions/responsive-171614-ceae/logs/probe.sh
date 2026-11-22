#!/bin/sh
# usage: probe.sh <outfile>
S="releases/R94 S1/PSM-12437 - Operator - View Mail Items Assigned After Account Closure/04_Execution/execu_2026-11-04_17-16-14/browser-sessions/responsive-171614-ceae"
npx playwright-cli -s=responsive-171614-ceae run-code --filename="$S/logs/layout-probe.js" 2>&1 | sed -n '/^### Result/,/^### Ran/p' | sed '1d;$d' | node -e 'let d="";process.stdin.on("data",c=>d+=c).on("end",()=>{const o=JSON.parse(JSON.parse(d));console.log(JSON.stringify(o,null,1))})' > "$1"
