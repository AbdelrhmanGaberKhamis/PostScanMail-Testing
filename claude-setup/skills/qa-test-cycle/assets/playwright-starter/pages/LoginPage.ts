import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

/** Example page object — replace the path and locators with the real app's. */
export class LoginPage extends BasePage {
  readonly heading = this.page.getByRole('heading', { name: /sign in|log in/i });
  readonly email = this.page.getByLabel(/email/i);
  readonly password = this.page.getByLabel(/password/i);
  readonly submit = this.page.getByRole('button', { name: /sign in|log in/i });

  constructor(page: Page) {
    super(page, '/login');
  }

  async signIn(email: string, password: string) {
    await this.email.fill(email);
    await this.password.fill(password);
    await this.submit.click();
  }
}
