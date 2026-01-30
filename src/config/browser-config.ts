import { devices, type PlaywrightTestConfig } from '@playwright/test';
import { ConfigUtil } from './config';

const isCI = !!process.env.CI;

/**
 * COMMON OPTIONS (typed correctly)
 */
const commonUse: PlaywrightTestConfig['use'] = {
    baseURL: process.env.BASE_URL,
    headless: ConfigUtil.getEnvVar("HEADLESS", "true") === "true",
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'on-first-retry',
};

/**
 * DESKTOP BROWSERS (STRICT & SAFE)
 */
export const desktopBrowsers = {
    chromium: {
        ...commonUse,
        browserName: 'chromium' as const,
        headless: isCI,
        viewport: null,
        launchOptions: {
            args: ['--start-maximized'],
        },
    },

    chrome: {
        ...commonUse,
        browserName: 'chromium' as const,
        channel: 'chrome',
        headless: isCI,
        viewport: null,
        launchOptions: {
            args: ['--start-maximized'],
        },
    },

    firefox: {
        ...commonUse,
        browserName: 'firefox' as const,
        headless: isCI,
        viewport: { width: 1520, height: 760 },
    },

    webkit: {
        ...commonUse,
        browserName: 'webkit' as const,
        headless: isCI,
        viewport: { width: 1520, height: 760 },
    },
};

/**
 * MOBILE BROWSERS (NO browserName / headless)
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
