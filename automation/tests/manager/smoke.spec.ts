import { test, expect, ANONYMOUS } from '@fixtures/test';
import { env } from '@config/env';
import { ROLES } from '@config/roles';

test.describe('Manager smoke', { tag: ['@smoke', '@manager'] }, () => {
  test('SMOKE-MG-01 [Manager][UI] check that super admin should land on the Store List with the main menu', {
    tag: ['@ui', '@positive'],
  }, async ({ storesList }) => {
    await test.step('Open the Manager with a saved session', async () => {
      await storesList.goto();
      await expect(storesList.page).toHaveURL(/\/dashboard\/stores-list/);
    });
    await test.step('Check the main menu entries', async () => {
      for (const item of ['Store List', 'Add New Store']) {
        await expect(storesList.sidebar.item(item)).toBeVisible();
      }
    });
  });

  test.describe('without a session', () => {
    test.use(ANONYMOUS);

    test('SMOKE-MG-02 [Manager][Authentication] check that super admin should log in with valid credentials from the login page', {
      tag: ['@authentication', '@positive'],
    }, async ({ managerLogin }) => {
      const { login, password } = env.user(ROLES.managerSuperAdmin.handle);
      await test.step('Open the Manager login page', async () => {
        await managerLogin.goto();
        await expect(managerLogin.heading).toBeVisible();
      });
      const stores = await test.step('Log in with the super admin account', () => managerLogin.login(login, password));
      await test.step('Check the Store List opens', async () => {
        await expect(stores.page).toHaveURL(/\/dashboard\/stores-list/);
      });
    });
  });
});
