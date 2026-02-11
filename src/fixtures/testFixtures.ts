import { test as base, expect } from '@playwright/test';
import { suite, story } from 'allure-js-commons';
import { HomePageActions } from '../pages/actions/home-page-actions/home-page-action';
import { LoginPageAction } from '../pages/actions/login-page-actions/login-page-actions';
import { ConfigUtil } from '../config/config';
import logger, { setLoggerForScenario } from '../config/looger-config';
import { WebActionUtil } from '../utils/WebActionUtil';
import { CommonPageAction } from '../pages/actions/common-page-action';
import { AddCustomerPageAction } from '../pages/actions/add-customer-actions/add-customer-action';
import { CustomerDetailsPageAction } from '../pages/actions/add-customer-actions/customer-details-action';
import { CustomerListPageAction } from '../pages/actions/add-customer-actions/customer-list-action';
import { WorkorderPageAction } from '../pages/actions/workorder-page-action';

/**
 * Custom test fixtures
 */
type MyFixtures = {
  loginPage: LoginPageAction;
  homePage: HomePageActions;
  config: ConfigUtil;
  commonPage: CommonPageAction;
  addCustomerPage: AddCustomerPageAction;
  customerDetailsPage: CustomerDetailsPageAction;
  customerListPage: CustomerListPageAction;
  workorderPage: WorkorderPageAction;
};

/**
 * Extending the base test with custom fixtures
 */
export const test = base.extend<MyFixtures>({
  page: async ({ page }, use, testInfo) => {
    setLoggerForScenario(testInfo.title);
    logger.info(`Starting test: ${testInfo.title}`);
    const actions = WebActionUtil.getInstance();
    actions.init(page);
    await use(page);
  },

  loginPage: async ({ page }, use) => {
    await use(new LoginPageAction(page));
  },

  homePage: async ({ page }, use) => {
    await use(new HomePageActions(page));
  },

  config: async ({ }, use) => {
    await use(new ConfigUtil());
  },

  commonPage: async ({ page }, use) => {
    await use(new CommonPageAction(page));
  },

  addCustomerPage: async ({ page }, use) => {
    await use(new AddCustomerPageAction(page));
  },

  customerDetailsPage: async ({ page }, use) => {
    await use(new CustomerDetailsPageAction(page));
  },

  customerListPage: async ({ page }, use) => {
    await use(new CustomerListPageAction(page));
  },

  workorderPage: async ({ page }, use) => {
    await use(new WorkorderPageAction(page));
  }
});

test.beforeEach(async ({ }, testInfo) => {
  const suiteName = process.env.SUITE || 'Regression';
  await suite(suiteName);
  await story(testInfo.title);
});

export { expect };
