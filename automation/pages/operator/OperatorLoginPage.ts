import { Locator, Page } from '@playwright/test';
import { BasePage } from '@core/BasePage';
import { OperatorRequestsPage } from './OperatorRequestsPage';

export class OperatorLoginPage extends BasePage {
  protected readonly app = 'operator' as const;
  readonly path = '/';

  readonly heading: Locator;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly rememberMe: Locator;
  readonly loginButton: Locator;
  readonly forgotPasswordLink: Locator;

  constructor(page: Page) {
    super(page);
    this.heading = page.getByRole('heading', { name: 'Operator Login' });
    this.emailInput = page.getByRole('textbox', { name: 'Email Address' });
    this.passwordInput = page.getByRole('textbox', { name: 'Password' });
    this.rememberMe = page.getByRole('checkbox', { name: 'Remember me' });
    this.loginButton = page.getByRole('button', { name: 'Log in' });
    this.forgotPasswordLink = page.getByRole('link', { name: 'Forgot my password' });
  }

  async waitForLoaded() {
    await this.heading.waitFor();
  }

  async login(email: string, password: string): Promise<OperatorRequestsPage> {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
    const requests = new OperatorRequestsPage(this.page);
    await requests.waitForLoaded();
    return requests;
  }
}
