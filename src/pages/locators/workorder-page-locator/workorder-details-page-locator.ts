import { Locator, Page } from "@playwright/test";
import { locatorUtils } from "../../../utils/LocatorUtils";

/**
 * Locators for the Work Order Details page.
 */
export class WorkorderDetailsPageLocator {
    public readonly workOrderDetailsTitle: Locator;
    public readonly statusOpen: Locator;
    public readonly customerAddressHeader: (customerAddressHeader: string) => Locator;
    public readonly siteNotes: (siteNotes: string) => Locator;
    public readonly workOrderNumber: Locator;
    public readonly agreementNone: Locator;

    /**
     * Initializes locators for the Work Order Details page.
     * @param page The Playwright Page object.
     */
    constructor(page: Page) {
        this.workOrderDetailsTitle = locatorUtils.getLocator(page, '//span[contains(text(),"Work Order Details")]');
        this.statusOpen = locatorUtils.getLocator(page, '//span[contains(@class,"status active") and text()="Open"]');
        this.customerAddressHeader = (customerAddressHeader: string) => locatorUtils.getLocator(page, `//div[@class="customer-address"]/child::h3[text()="${customerAddressHeader}"]`);
        this.siteNotes = (siteNotes: string) => locatorUtils.getLocator(page, `//label[text()="Site Notes"]/parent::div[contains(text(),"${siteNotes}")]`);
        this.workOrderNumber = locatorUtils.getLocator(page, '//span[@class="wo-status wo-num ng-star-inserted"]');
        this.agreementNone = locatorUtils.getLocator(page, '//label[text()="Agreement"]/following::div[text()="None"]');
    }
}