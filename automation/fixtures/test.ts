import fs from 'fs';
import { test as base, expect } from '@playwright/test';
import { RoleName, tokenPath } from '@config/roles';
import { registerPopupHandlers } from '@core/popups';
import { AuthApi } from '@api/AuthApi';
import { OperatorApi } from '@api/OperatorApi';
import { UserApi } from '@api/UserApi';
import { ManagerApi } from '@api/ManagerApi';
import { OperatorLoginPage } from '@pages/operator/OperatorLoginPage';
import { OperatorRequestsPage } from '@pages/operator/OperatorRequestsPage';
import { MailboxLoginPage } from '@pages/mailbox/MailboxLoginPage';
import { InboxPage } from '@pages/mailbox/InboxPage';
import { ManagerLoginPage } from '@pages/manager/ManagerLoginPage';
import { StoresListPage } from '@pages/manager/StoresListPage';
import { ClosedAccountsReportPage } from '@pages/operator/ClosedAccountsReportPage';
import { MailItemFactory } from '@factories/MailItemFactory';

/** Token saved by the setup project for a role (never printed). */
export function roleToken(role: RoleName): string {
  const file = tokenPath(role);
  if (!fs.existsSync(file)) throw new Error(`No saved token for ${role}. Run: npm run auth`);
  return fs.readFileSync(file, 'utf8').trim();
}

interface Pages {
  operatorLogin: OperatorLoginPage;
  operatorRequests: OperatorRequestsPage;
  closedAccountsReport: ClosedAccountsReportPage;
  mailboxLogin: MailboxLoginPage;
  inbox: InboxPage;
  managerLogin: ManagerLoginPage;
  storesList: StoresListPage;
}

interface Apis {
  authApi: AuthApi;
  /** signed in as operatorAdmin */
  operatorApi: OperatorApi;
  /** signed in as mailboxUser */
  userApi: UserApi;
  /** signed in as managerSuperAdmin */
  managerApi: ManagerApi;
}

interface Factories {
  /** new mail via the Operator API (operatorAdmin) */
  mailItems: MailItemFactory;
}

interface Auto {
  popupHandlers: void;
}

export const test = base.extend<Pages & Apis & Factories & Auto>({
  popupHandlers: [async ({ page }, use) => {
    await registerPopupHandlers(page);
    await use();
  }, { auto: true }],

  operatorLogin: async ({ page }, use) => use(new OperatorLoginPage(page)),
  operatorRequests: async ({ page }, use) => use(new OperatorRequestsPage(page)),
  closedAccountsReport: async ({ page }, use) => use(new ClosedAccountsReportPage(page)),
  mailboxLogin: async ({ page }, use) => use(new MailboxLoginPage(page)),
  inbox: async ({ page }, use) => use(new InboxPage(page)),
  managerLogin: async ({ page }, use) => use(new ManagerLoginPage(page)),
  storesList: async ({ page }, use) => use(new StoresListPage(page)),

  authApi: async ({ request }, use) => use(new AuthApi(request)),
  operatorApi: async ({ request }, use) => use(new OperatorApi(request, roleToken('operatorAdmin'))),
  userApi: async ({ request }, use) => use(new UserApi(request, roleToken('mailboxUser'))),
  managerApi: async ({ request }, use) => use(new ManagerApi(request, roleToken('managerSuperAdmin'))),

  mailItems: async ({ operatorApi }, use) => use(new MailItemFactory(operatorApi)),
});

export { expect };

/** Use inside a describe to run with no saved session (login / unauthorized tests). */
export const ANONYMOUS = { storageState: { cookies: [], origins: [] } };
