# [PSM-12352][Mailbox][Zapier] "Connect with Zapier" opens zapier.com without noopener — window.opener is exposed to the Zapier tab

## Description
On the Zapier integration page (Settings → Integrations → Zapier), the "Connect with Zapier" button opens zapier.com in a new tab without the `noopener` protection. The new tab therefore keeps a reference to the PostScan Mail tab in `window.opener`.

With that reference, the opened site (or anything it redirects to) can call `window.opener.location = "<another URL>"` and silently replace the PostScan Mail tab in the background, for example with a fake PostScan Mail login page. This is known as reverse tabnabbing. Today the target is the trusted zapier.com, but the PostScan Mail tab's security should not depend on how a third-party site behaves.

The fix is small: open the tab with `noopener` (and `noreferrer` if the referrer is not needed). For example, use `window.open(url, '_blank', 'noopener,noreferrer')`, or `rel="noopener noreferrer"` on an `<a target="_blank">` link.

Story: PSM-12352 · Severity: Low (security hardening)

## Steps To Reproduce
1. Open https://appbeta.postscanmail.com/login in Google Chrome.
2. Log in with Email `tj@softxpertdev.com` and the Account Owner password, then click **Log in**.
3. If the "Account Security" (2FA) popup appears, click **Cancel**. If "Share Your Feedback" appears, close it with **X**.
4. Click **SETTINGS** at the bottom of the left side menu.
5. Scroll the settings side menu down to the **Integrations** group and click **Zapier**. The page opens at https://appbeta.postscanmail.com/settings/integrations/zapier.
6. Click the **Connect with Zapier** button in the "Ready to connect?" panel. A new tab opens at https://zapier.com/.
7. In the new zapier.com tab, press **F12** and open the **Console** tab.
8. Type `window.opener === null` and press **Enter**.

## Expected Results
- The console prints `true`, because `window.opener` is `null`.
- The zapier.com tab has no reference back to the PostScan Mail tab, since the tab was opened with `noopener` (and `noreferrer`).

## Actual Results
- The console prints `false`, because `window.opener` is set and refers to the PostScan Mail tab.
- The zapier.com tab can change the location of the PostScan Mail tab through `window.opener.location`.
- `document.referrer` in the Zapier tab is `https://appbeta.postscanmail.com/`.

## Attachments
- `bugs/screenshots/initial-151721-0342-s13-zapier-website.png`: the zapier.com tab opened by "Connect with Zapier"
- `bugs/screenshots/initial-151721-0342-s13-network.log`: click capture showing the new tab, the zapier.com URL, `window.opener` present and the referrer
- Run report: `executions/execu_2026-10-14_15-17-21/report.md`, scenario "check that user should be redirected to the Zapier website when clicking "Connect with Zapier""

## Environments
- **Environment:** Beta, Mailbox web app (https://appbeta.postscanmail.com)
- **Page:** /settings/integrations/zapier, initial (not connected) state
- **User role:** Account Owner (tj@softxpertdev.com)
- **Browser:** Chromium (Playwright 1.64, headless), desktop 1440×900. Reproducible in any Chromium-based browser when the tab is opened through `window.open` without `noopener`.
- **OS:** Windows 11
- **Date found:** 2026-10-14 (UTC), run `execu_2026-10-14_15-17-21`, session `initial-151721-0342`
