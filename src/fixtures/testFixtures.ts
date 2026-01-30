import { test as base, expect } from '@playwright/test';
import { suite, feature, story } from 'allure-js-commons';
import { HomePageActions } from '../pages/actions/home-page-actions/home-page-action';
import { LoginPageAction } from '../pages/actions/login-page-actions/login-page-actions';
import { PageFactory } from '../../factory/page-factory';
import { ConfigUtil } from '../config/config';
import logger, { setLoggerForScenario } from '../config/looger-config';


type MyFixtures = {
  loginPage: LoginPageAction;
  homePage: HomePageActions;
  factory: PageFactory;
  config: ConfigUtil;
};

/**
 * Custom test fixtures extending Playwright's base test.
 * Provides page actions and configuration utilities.
 * @param page Playwright Page object.
 * @param use Function to use the fixture.
 * @param testInfo Test information object.
 * @returns Promise<void>
 */
export const test = base.extend<MyFixtures>({
  page: async ({ page }, use, testInfo) => {
    setLoggerForScenario(testInfo.title);
    logger.info(`Starting test: ${testInfo.title}`);
    await use(page);
  },

  loginPage: async ({ page }, use) => {
    await use(new LoginPageAction(page));
  },

  homePage: async ({ page }, use) => {
    await use(new HomePageActions(page));
  },

  factory: async ({ page }, use) => {
    await use(new PageFactory(page));
  },

  config: async ({}, use) => {
    await use(new ConfigUtil());
  },
});

test.beforeEach(async ({}, testInfo) => {

    const suiteName = process.env.SUITE || 'Regression';

    await suite(suiteName);
    //await feature(testInfo.file);
    await story(testInfo.title);

});

export { expect };
