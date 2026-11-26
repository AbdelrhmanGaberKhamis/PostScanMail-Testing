import { test, expect, ANONYMOUS } from '@fixtures/test';
import { env } from '@config/env';
import { ROLES } from '@config/roles';

test.describe('Mailbox smoke', { tag: ['@smoke', '@mailbox'] }, () => {
  test('SMOKE-MB-01 [Mailbox][UI] check that user should land on the Inbox with the folder menu', {
    tag: ['@ui', '@positive'],
  }, async ({ inbox }) => {
    await test.step('Open the Mailbox with a saved session', async () => {
      await inbox.goto();
      await expect(inbox.page).toHaveTitle(/Inbox/);
    });
    await test.step('Check the main folders and SETTINGS are shown', async () => {
      for (const f of ['Inbox', 'Scan Archive', 'All Mail Items', 'Trash'] as const) {
        await expect(inbox.sidebar.folder(f)).toBeVisible();
      }
      await expect(inbox.sidebar.settingsButton).toBeVisible();
    });
  });

  test.describe('without a session', () => {
    test.use(ANONYMOUS);

    test('SMOKE-MB-02 [Mailbox][Authentication] check that user should log in with valid credentials from the login page', {
      tag: ['@authentication', '@positive'],
    }, async ({ mailboxLogin }) => {
      const { login, password } = env.user(ROLES.mailboxUser.handle);
      await test.step('Open the Mailbox login page', async () => {
        await mailboxLogin.goto();
        await expect(mailboxLogin.loginButton).toBeVisible();
      });
      const inbox = await test.step('Log in with the customer account', () => mailboxLogin.login(login, password));
      await test.step('Check the Inbox opens', async () => {
        await expect(inbox.page).toHaveURL(/\/mail\/inbox/);
        await expect(inbox.sidebar.folder('Inbox')).toBeVisible();
      });
    });

    test('SMOKE-MB-03 [Mailbox][Authorization] check that the system should redirect an unauthenticated user to the login page', {
      tag: ['@authorization', '@negative'],
    }, async ({ page, mailboxLogin }) => {
      await page.goto(env.urls.mailbox + '/mail/inbox');
      await expect(page).toHaveURL(/\/login/);
      await expect(mailboxLogin.loginButton).toBeVisible();
    });
  });
});
