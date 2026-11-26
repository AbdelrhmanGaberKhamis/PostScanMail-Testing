import { test, expect, ANONYMOUS } from '@fixtures/test';
import { env } from '@config/env';
import { ROLES } from '@config/roles';

test.describe('Operator smoke', { tag: ['@smoke', '@operator'] }, () => {
  test('SMOKE-OP-01 [Operator][UI] check that operator should land on Mail Requests with the main navigation', {
    tag: ['@ui', '@positive'],
  }, async ({ operatorRequests }) => {
    await test.step('Open the Operator portal with a saved session', async () => {
      await operatorRequests.goto();
      await expect(operatorRequests.page).toHaveURL(/\/mail\/requests\/all/);
    });
    await test.step('Check the Requests screen and the main sections', async () => {
      await expect(operatorRequests.heading).toBeVisible();
      for (const s of ['Mail', 'Customers', 'Reports', 'Settings'] as const) {
        await expect(operatorRequests.nav.section(s)).toBeVisible();
      }
      for (const t of ['Requests', 'Upload New Mail', 'Assign Mail', 'Mail Management'] as const) {
        await expect(operatorRequests.nav.mailTab(t)).toBeVisible();
      }
    });
  });

  test.describe('without a session', () => {
    test.use(ANONYMOUS);

    test('SMOKE-OP-02 [Operator][Authentication] check that operator should log in with valid credentials from the login page', {
      tag: ['@authentication', '@positive'],
    }, async ({ operatorLogin }) => {
      const { login, password } = env.user(ROLES.operatorAdmin.handle);
      await test.step('Open the Operator login page', async () => {
        await operatorLogin.goto();
        await expect(operatorLogin.heading).toBeVisible();
      });
      const requests = await test.step('Log in with the operator account', () => operatorLogin.login(login, password));
      await test.step('Check the Requests screen opens', async () => {
        await expect(requests.heading).toBeVisible();
        await expect(requests.page).toHaveURL(/\/mail\/requests/);
      });
    });

    test('SMOKE-OP-03 [Operator][Authorization] check that the system should redirect an unauthenticated user to the login page', {
      tag: ['@authorization', '@negative'],
    }, async ({ page, operatorLogin }) => {
      await page.goto(env.urls.operator + '/mail/requests/all');
      await expect(operatorLogin.heading).toBeVisible();
    });
  });
});
