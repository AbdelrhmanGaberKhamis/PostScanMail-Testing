#!/bin/sh
# usage: rows.sh <logfile>
cd "C:/Users/Lenovo/Desktop/PostScanMail-Testing"
SD="releases/R94 S1/00_Sprint-Reports/09_Regression/Regression - Prestage (R94 S1)/execu_2026-11-05_17-26-07/browser-sessions/r6-report-172607-74bd"
npx playwright-cli -s=r6-report-172607-74bd run-code --filename="$SD/logs/rows.js" 2>&1 | node -e 'let s=require("fs").readFileSync(0,"utf8");let m=s.match(/### Result\n(".*")/);let t=m?JSON.parse(m[1]):s;t=t.split("\n").filter(l=>/^\d+:  \|/.test(l)||/^PAGER/.test(l)).map(l=>l.replace(/ Prev page.*/,"")).join("\n");console.log(t)' | tee "${1:-/dev/null}"
