import { Page } from '@playwright/test';

/**
 * Random post-login popups (Mailbox): "2FA recommendation" (Cancel) and "Share Your Feedback" (X).
 * Registered once per page with addLocatorHandler, so any action they block is retried after closing them.
 */
export async function registerPopupHandlers(page: Page): Promise<void> {
  const twoFa = page.getByRole('dialog').filter({ hasText: /two[- ]factor|2FA/i });
  await page.addLocatorHandler(twoFa, async () => {
    await twoFa.getByRole('button', { name: /cancel/i }).click();
  }, { noWaitAfter: true });

  const feedback = page.getByRole('dialog').filter({ hasText: /share your feedback/i });
  await page.addLocatorHandler(feedback, async () => {
    await feedback.getByRole('button', { name: /close|×|x/i }).first().click();
  }, { noWaitAfter: true });
}
