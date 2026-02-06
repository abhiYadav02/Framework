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
  video: 'retain-on-failure',
  trace: 'on-first-retry',
};

/**
 * DESKTOP BROWSERS
 */
export const desktopBrowsers = {
  chromium: {
    ...commonUse,
    browserName: 'chromium' as const,
    headless: ConfigUtil.getEnvVar('HEADLESS') === 'true',
    viewport: null,
    launchOptions: {
      args: ['--start-maximized'],
    },
  },

  chrome: {
    ...commonUse,
    browserName: 'chromium' as const,
    channel: 'chrome',
    headless: ConfigUtil.getEnvVar('HEADLESS') === 'true',
    viewport: null,
    launchOptions: {
      args: ['--start-maximized'],
    },
  },

  firefox: {
    ...commonUse,
    browserName: 'firefox' as const,
    headless: ConfigUtil.getEnvVar('HEADLESS') === 'true',
    viewport: { width: 1520, height: 760 },
  },

  webkit: {
    ...commonUse,
    browserName: 'webkit' as const,
    headless: ConfigUtil.getEnvVar('HEADLESS') === 'true',
    viewport: { width: 1520, height: 760 },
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
  },

  iphone: {
    ...commonUse,
    ...devices['iPhone 14'],
  },

  ipad: {
    ...commonUse,
    ...devices['iPad Pro 11'],
  },
};
