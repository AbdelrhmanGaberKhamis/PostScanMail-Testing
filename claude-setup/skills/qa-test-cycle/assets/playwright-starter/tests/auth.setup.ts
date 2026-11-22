import { test as setup, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

/**
 * Signs in each role once and saves the session for the test projects.
 * Credentials come only from environment variables. Add one setup per role.
 * Adapt the locators and the success check to the real app.
 */
setup('sign in as admin', async ({ page }) => {
  const email = process.env.ADMIN_EMAIL;
  const password = process.env.ADMIN_PASSWORD;
  if (!email || !password) throw new Error('Set ADMIN_EMAIL and ADMIN_PASSWORD in .env');

  const login = new LoginPage(page);
  await login.goto();
  await login.signIn(email, password);
  await expect(page).not.toHaveURL(/login/);

  await page.context().storageState({ path: 'auth/admin.json' });
});
