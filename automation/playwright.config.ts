import { defineConfig, devices } from '@playwright/test';
import { env } from './config/env';
import { storageStatePath } from './config/roles';

/**
 * PostScanMail automation. ENV=beta|stage|prestage (default beta).
 *   npm run auth          → sign every role in (API) and save sessions to .auth/<env>/
 *   npm test              → all projects (setup runs first automatically)
 *   npm run test:smoke    → @smoke only
 */
export default defineConfig({
  testDir: './tests',
  outputDir: './reports/artifacts',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  // beta slows down under parallel report loads → 2 workers (override with --workers)
  workers: process.env.CI || env.name === 'beta' ? 2 : 4,
  timeout: 60_000,
  expect: { timeout: 15_000 },
  reporter: [
    ['list'],
    ['html', { outputFolder: 'reports/html', open: 'never' }],
    ['junit', { outputFile: 'reports/junit.xml' }],
    ['json', { outputFile: 'reports/results.json' }],
  ],
  use: {
    ...devices['Desktop Chrome'],
    viewport: { width: 1440, height: 900 },
    timezoneId: env.timezone || 'UTC',
    actionTimeout: 15_000,
    navigationTimeout: 45_000,
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },
  metadata: { env: env.name, apiBase: env.apiBase },
  projects: [
    { name: 'setup', testMatch: /setup\/.*\.setup\.ts/ },
    {
      name: 'operator',
      testMatch: /operator\/.*\.spec\.ts/,
      dependencies: ['setup'],
      use: { baseURL: env.urls.operator, storageState: storageStatePath('operatorAdmin') },
    },
    {
      name: 'mailbox',
      testMatch: /mailbox\/.*\.spec\.ts/,
      dependencies: ['setup'],
      use: { baseURL: env.urls.mailbox, storageState: storageStatePath('mailboxUser') },
    },
    {
      name: 'manager',
      testMatch: /manager\/.*\.spec\.ts/,
      dependencies: ['setup'],
      use: { baseURL: env.urls.manager, storageState: storageStatePath('managerSuperAdmin') },
    },
    {
      name: 'api',
      testMatch: /api\/.*\.spec\.ts/,
      dependencies: ['setup'],
    },
  ],
});
