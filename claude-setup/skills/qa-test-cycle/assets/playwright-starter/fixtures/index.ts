import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

/**
 * Shared fixtures: specs import { test, expect } from here and receive page
 * objects ready to use. Add a fixture per page object as the suite grows.
 */
type Pages = {
  loginPage: LoginPage;
};

export const test = base.extend<Pages>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
});

export { expect } from '@playwright/test';

/** Unique suffix for test data that must not collide between runs. */
export const unique = (prefix: string) => `${prefix}-${Date.now()}`;
