import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests/e2e',
  timeout: 30000,
  fullyParallel: false,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: 1,
  // Report to Orangebeard only where a token is configured (the pipelines)
  reporter: process.env.ORANGEBEARD_TOKEN
    ? [['list'], ['@orangebeard-io/playwright-orangebeard-reporter']]
    : 'list',
  use: {
    trace: 'on-first-retry',
  },
});
