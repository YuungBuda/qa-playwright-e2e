// @ts-check
const { defineConfig, devices } = require('@playwright/test');

/**
 * Central configuration for the suite.
 * Every knob that changes between a developer machine and CI lives here.
 */
module.exports = defineConfig({
  testDir: './tests',

  /* Run tests in parallel; on CI keep it bounded so the demo site is not hammered. */
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 2 : undefined,

  reporter: [
    ['list'],
    ['html', { outputFolder: 'playwright-report', open: 'never' }],
    ['junit', { outputFile: 'results/junit.xml' }],
  ],

  timeout: 30_000,
  expect: { timeout: 7_000 },

  use: {
    baseURL: process.env.BASE_URL || 'https://www.saucedemo.com',
    /* The target application marks its hooks with data-test, not data-testid. */
    testIdAttribute: 'data-test',
    actionTimeout: 10_000,
    navigationTimeout: 20_000,
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },

  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    { name: 'mobile-chrome', use: { ...devices['Pixel 7'] } },
  ],
});
