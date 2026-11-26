import { Locator, Page } from '@playwright/test';
import { BasePage } from '@core/BasePage';
import { InboxPage } from './InboxPage';

export class MailboxLoginPage extends BasePage {
  protected readonly app = 'mailbox' as const;
  readonly path = '/login';

  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly forgotPasswordLink: Locator;

  constructor(page: Page) {
    super(page);
    // FOLLOW-UP: Mailbox login inputs have no accessible name / data-testid → CSS fallback.
    this.emailInput = page.locator('input[type="email"]');
    this.passwordInput = page.locator('input[type="password"]');
    this.loginButton = page.getByRole('button', { name: 'Log in' });
    this.forgotPasswordLink = page.getByRole('link', { name: 'Forgot your password ?' });
  }

  async waitForLoaded() {
    await this.loginButton.waitFor();
  }

  async login(email: string, password: string): Promise<InboxPage> {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
    const inbox = new InboxPage(this.page);
    await inbox.waitForLoaded();
    return inbox;
  }
}
