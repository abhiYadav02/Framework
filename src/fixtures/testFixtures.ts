import { test as base, expect } from '@playwright/test';
import { suite, story } from 'allure-js-commons';
import { HomePageActions } from '../pages/actions/home-page-actions/home-page-action';
import { ConfigUtil } from '../config/config';
import logger, { setLoggerForScenario } from '../config/looger-config';
import { CommonPageAction } from '../pages/actions/common-page-action';
import { AddCustomerPageAction } from '../pages/actions/add-customer-actions/add-customer-action';
import { CustomerDetailsPageAction } from '../pages/actions/add-customer-actions/customer-details-action';
import { CustomerListPageAction } from '../pages/actions/add-customer-actions/customer-list-action';
import { WorkorderPageAction } from '../pages/actions/workorder-action-page/workorder-create-page-action';
import { initializeFramework } from '../utils/FrameworkBootstrapUtil';
import { LoginPageAction } from '../pages/actions/login-page-actions/login-page-actions';
import { CustomerPageAction } from '../pages/actions/master-settings-actions/customer-page-action';
import { WorkOrderSettingsPageAction } from '../pages/actions/master-settings-actions/workorder-setting-action';
import { WorkorderDetailsAction } from '../pages/actions/workorder-action-page/workorder-details-page-action';
import { AddAgreementPageAction } from '../pages/actions/agreement-page-action/add-agreement-page-action';
import { ListAgreementPageAction } from '../pages/actions/agreement-page-action/list-agreement-page-action';
import { InvoicePageAction } from '../pages/actions/workorder-action-page/invoice-page-action';
import { TimesheetPageActions } from '../pages/actions/workorder-action-page/timesheet-page-action';
import { DispatchBoardPageActions } from '../pages/actions/dispatch-board-page-actions/dispatch-board-page-actions';
import { InventoryPageAction } from '../pages/actions/item-page-actions/inventory-page-action';
import { ItemsListPageAction } from '../pages/actions/item-page-actions/items-list-page-action';
import { NonInventoryPageAction } from '../pages/actions/item-page-actions/non-inventory-page-action';
import { ServicePageAction } from '../pages/actions/item-page-actions/service-page-action';
import { AssemblyPageAction } from '../pages/actions/item-page-actions/assembly-page-action';
import { FlatRatePageAction } from '../pages/actions/item-page-actions/flat-rate-page-action';
import { DiscountPageAction } from '../pages/actions/item-page-actions/discount-page-action';
import { SubtotalPageAction } from '../pages/actions/item-page-actions/subtotal-page-action';
import { PackageItemPageAction } from '../pages/actions/item-page-actions/package-page-action';
import { UtilityButtonsActions } from '../pages/actions/item-page-actions/utility-buttons.actions';
import { UpdateUtilityAction } from '../pages/actions/item-page-actions/update-utility-action';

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
  masterSettingsPage: CustomerPageAction;
  workOrderPageSettings: WorkOrderSettingsPageAction;
  workorderDetailsPage: WorkorderDetailsAction;
  addAgreementPageAction: AddAgreementPageAction;
  listAgreementPageAction: ListAgreementPageAction;
  invoicePageAction: InvoicePageAction;
  timesheetPageAction: TimesheetPageActions;
  dispatchBoardPage: DispatchBoardPageActions;
  inventoryPageAction: InventoryPageAction;
  itemsListPageAction: ItemsListPageAction;
  nonInventoryPageAction: NonInventoryPageAction;
  servicePageAction: ServicePageAction;
  assemblyPageAction: AssemblyPageAction;
  flatRatePageAction: FlatRatePageAction;
  discountPageAction: DiscountPageAction;
  subtotalPageAction: SubtotalPageAction;
  packageItemPageAction: PackageItemPageAction;
  utilityButtonsActions: UtilityButtonsActions;
  utilityUpdateAction: UpdateUtilityAction;
};

/**
 * Extending the base test with custom fixtures
 */
export const test = base.extend<MyFixtures>({
  page: async ({ page }, use, testInfo) => {
    setLoggerForScenario(testInfo.title);
    logger.info(`Starting test: ${testInfo.title}`);
    initializeFramework(page);
    const commonPage = new CommonPageAction(page);
    const stopPopupHandler = commonPage.startAnnouncementPopupHandler();
    await use(page);
    stopPopupHandler();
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
  },
  masterSettingsPage: async ({ page }, use) => {
    await use(new CustomerPageAction(page));
  },

  workOrderPageSettings: async ({ page }, use) => {
    await use(new WorkOrderSettingsPageAction(page));
  },
  workorderDetailsPage: async ({ page }, use) => {
    await use(new WorkorderDetailsAction(page));
  },
  addAgreementPageAction: async ({ page }, use) => {
    await use(new AddAgreementPageAction(page));
  },
  listAgreementPageAction: async ({ page }, use) => {
    await use(new ListAgreementPageAction(page));
  },
  invoicePageAction: async ({ page }, use) => {
    await use(new InvoicePageAction(page));
  },
  timesheetPageAction: async ({ page }, use) => {
    await use(new TimesheetPageActions(page));
  },
  dispatchBoardPage: async ({ page }, use) => {
    await use(new DispatchBoardPageActions(page));
  },
  inventoryPageAction: async ({ page }, use) => {
    await use(new InventoryPageAction(page));
  },
  itemsListPageAction: async ({ page }, use) => {
    await use(new ItemsListPageAction(page));
  },
  nonInventoryPageAction: async ({ page }, use) => {
    await use(new NonInventoryPageAction(page));
  },
  servicePageAction: async ({ page }, use) => {
    await use(new ServicePageAction(page));
  },
  assemblyPageAction: async ({ page }, use) => {
    await use(new AssemblyPageAction(page));
  },
  flatRatePageAction: async ({ page }, use) => {
    await use(new FlatRatePageAction(page));
  },
  discountPageAction: async ({ page }, use) => {
    await use(new DiscountPageAction(page));
  },
  subtotalPageAction: async ({ page }, use) => {
    await use(new SubtotalPageAction(page));
  },
  packageItemPageAction: async ({ page }, use) => {
    await use(new PackageItemPageAction(page));
  },
  utilityButtonsActions: async ({ page }, use) => {
    await use(new UtilityButtonsActions(page));
  },
  utilityUpdateAction: async ({ page }, use) => {
    await use(new UpdateUtilityAction(page));
  }
});

test.beforeEach(async ({ }, testInfo) => {
  const suiteName = process.env.SUITE || 'Regression';
  await suite(suiteName);
  await story(testInfo.title);
});

export { expect };
