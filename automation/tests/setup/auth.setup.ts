import fs from 'fs';
import { test as setup, expect } from '@playwright/test';
import { env, AUTH_DIR } from '@config/env';
import { ROLES, RoleName, storageStatePath, tokenPath } from '@config/roles';
import { AuthApi } from '@api/AuthApi';

/**
 * Signs every role in ONCE through the API, injects the token into the portal's
 * localStorage (auth_token + auth_token_date — same as the apps do), checks the home
 * screen opens, then saves storageState + token for the test projects.
 */
fs.mkdirSync(AUTH_DIR, { recursive: true });

for (const role of Object.keys(ROLES) as RoleName[]) {
  const r = ROLES[role];

  setup(`sign in ${role} (${r.app})`, async ({ browser, request }) => {
    const { login, password } = env.user(r.handle);
    const token = await new AuthApi(request).login(r.app, login, password);
    fs.writeFileSync(tokenPath(role), token, { mode: 0o600 });

    const context = await browser.newContext();
    const page = await context.newPage();
    const origin = env.urls[r.app];
    await page.goto(origin, { waitUntil: 'domcontentloaded' });
    await page.evaluate((t) => {
      localStorage.setItem('auth_token', t);
      localStorage.setItem('auth_token_date', String(Date.now()));
    }, token);
    await page.goto(origin + r.home, { waitUntil: 'domcontentloaded' });
    await expect(page).toHaveURL(new RegExp(r.home.replace(/\//g, '\\/')));
    await expect(page.getByRole('link').first()).toBeVisible();

    await context.storageState({ path: storageStatePath(role) });
    await context.close();
  });
}
