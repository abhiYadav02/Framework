import { defineConfig } from '@playwright/test';
import { timeouts } from './src/config/timeouts-config';
import { desktopBrowsers, mobileBrowsers } from './src/config/browser-config';
import { ConfigUtil } from './src/config/config';

ConfigUtil.init();

const selectedBrowsers =
  ConfigUtil.getEnvVar('BROWSERS', 'chromium').split(',').map(b => b.trim().toLowerCase());

const allProjects = [
  { name: 'chromium', use: desktopBrowsers.chromium },
  { name: 'chrome', use: desktopBrowsers.chrome },
  { name: 'firefox', use: desktopBrowsers.firefox },
  { name: 'webkit', use: desktopBrowsers.webkit },

  { name: 'android', use: mobileBrowsers.android },
  { name: 'iphone', use: mobileBrowsers.iphone },
  { name: 'ipad', use: mobileBrowsers.ipad },
];

const projects = allProjects.filter(project =>
  selectedBrowsers.includes(project.name.toLowerCase())
);

/**
 * See https://playwright.dev/docs/test-configuration.
 */
export default defineConfig({
  testDir: './tests',
  testMatch: ['**/*.ts'],

  /* Run tests in files in parallel */
  fullyParallel: true,

/* Fail the build on CI if you accidentally left test.only in the source code. */  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
 /* Opt out of parallel tests on CI. */
  workers: process.env.CI ? 2 : undefined,

  timeout: timeouts.huge,

  globalSetup: require.resolve('./src/config/global-config'),

  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  reporter: [
    ['list'],
    [
      'html',
      {
        outputFolder: 'report/html-report',
        open: 'never',
      },
    ],
    [
      'allure-playwright',
      {
        outputFolder: 'allure-results',
        open: false,
      },
    ],
  ],

  /* Configure projects for major browsers */
  projects,

  /* Run your local dev server before starting the tests */
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://localhost:3000',
  //   reuseExistingServer: !process.env.CI,
  // },
});
