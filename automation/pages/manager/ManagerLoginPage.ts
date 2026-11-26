import { Locator, Page } from '@playwright/test';
import { BasePage } from '@core/BasePage';
import { StoresListPage } from './StoresListPage';

export class ManagerLoginPage extends BasePage {
  protected readonly app = 'manager' as const;
  readonly path = '/';

  readonly heading: Locator;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;

  constructor(page: Page) {
    super(page);
    this.heading = page.getByRole('heading', { name: 'Manager Login' });
    this.usernameInput = page.getByRole('textbox', { name: 'Username' });
    this.passwordInput = page.getByRole('textbox', { name: 'Password' });
    this.loginButton = page.getByRole('button', { name: /^Login/ });
  }

  async waitForLoaded() {
    await this.heading.waitFor();
  }

  async login(username: string, password: string): Promise<StoresListPage> {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
    const stores = new StoresListPage(this.page);
    await stores.waitForLoaded();
    return stores;
  }
}
