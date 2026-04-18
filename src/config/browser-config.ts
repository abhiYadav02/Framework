import { devices, type PlaywrightTestConfig } from '@playwright/test';
import { ConfigUtil } from './config';

ConfigUtil.init();

/**
 * COMMON OPTIONS (shared across all browsers)
 */
const commonUse: PlaywrightTestConfig['use'] = {
  baseURL: ConfigUtil.getEnvVar('BASE_URL'),
  headless: ConfigUtil.getEnvVar('HEADLESS') === 'true',
  screenshot: 'only-on-failure',
  video: {
    mode: 'on',
    size: { width: 1920, height: 920 }
  },
  trace: 'retain-on-failure',
};

/**
 * Chromium/Chrome launch args to prevent timer throttling in CI headless mode.
 * Fixes PrimeNG (and other JS timer-based) components not auto-dismissing.
 */
const chromiumArgs = [
  '--no-sandbox',
  '--disable-setuid-sandbox',
  '--disable-background-timer-throttling',    // Prevents setTimeout/setInterval from being throttled
  '--disable-backgrounding-occluded-windows', // Keeps window active when not visible
  '--disable-renderer-backgrounding',         // Prevents renderer from being deprioritized
  '--start-maximized',
  ...(process.env.CI ? [
    '--window-size=1920,920',                 // Forces window size in headless CI (--start-maximized has no effect headless)
  ] : []),
];

/**
 * DESKTOP BROWSERS
 */
export const desktopBrowsers = {
  chromium: {
    ...commonUse,
    browserName: 'chromium' as const,
    viewport: process.env.CI ? { width: 1920, height: 920 } : null,
    launchOptions: {
      args: chromiumArgs,
      slowMo: 100,
    },
  },

  chrome: {
    ...commonUse,
    browserName: 'chromium' as const,
    channel: 'chrome',
    viewport: process.env.CI ? { width: 1920, height: 920 } : null,
    launchOptions: {
      args: chromiumArgs,
      slowMo: 100,
    },
  },

  edge: {
    ...commonUse,
    browserName: 'chromium' as const,
    channel: 'msedge',
    viewport: process.env.CI ? { width: 1920, height: 920 } : null,
    launchOptions: {
      args: chromiumArgs,
      slowMo: 100,
    },
  },

  firefox: {
    ...commonUse,
    browserName: 'firefox' as const,
    viewport: { width: 1520, height: 760 },
    launchOptions: {
      slowMo: 100,
    },
  },

  webkit: {
    ...commonUse,
    browserName: 'webkit' as const,
    viewport: { width: 1520, height: 760 },
    launchOptions: {
      slowMo: 100,
    },
  },
};

/**
 * MOBILE BROWSERS
 * NOTE:
 * - Do NOT override browserName or headless
 * - Devices already define them
 */
export const mobileBrowsers = {
  android: {
    ...commonUse,
    ...devices['Pixel 7'],
    launchOptions: {
      slowMo: 100,
    },
  },

  iphone: {
    ...commonUse,
    ...devices['iPhone 14'],
    launchOptions: {
      slowMo: 100,
    },
  },

  ipad: {
    ...commonUse,
    ...devices['iPad Pro 11'],
    launchOptions: {
      slowMo: 100,
    },
  },
};
