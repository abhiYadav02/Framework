import { defineConfig, devices } from "@playwright/test";
import { timeouts } from "./src/config/timeouts-config";
import path from "path";
import dotenv from "dotenv";
import { ConfigUtil } from "./src/config/config";
import { desktopBrowsers, mobileBrowsers } from './src/config/browser-config';

const ENV = process.env.ENV;

const envFile = path.join(__dirname, `src/config/env/${ENV}.env`);

dotenv.config({ path: envFile });

const selectedBrowsers =
  process.env.BROWSERS?.split(',').map(b => b.trim().toLowerCase()) ?? ['chromium'];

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
  testDir: "./tests",
  testMatch: ["**/regression/**/*.ts"],
  /* Run tests in files in parallel */
  fullyParallel: true,
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  /* Retry on CI only */
  retries: process.env.CI ? 2 : 0,
  /* Opt out of parallel tests on CI. */
  workers: process.env.CI ? 1 : undefined,

  timeout: timeouts.huge,

  globalSetup: require.resolve('./src/config/global-config'),

  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  reporter: [
    ["list"],
    [
      "html",
      {
        outputFolder: "report/html-report",
        open: "never",
      },
    ],
    [
      "allure-playwright",
      {
        outputFolder: "./report/allure-results",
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
