import { Locator, Page } from "@playwright/test";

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
        this.workOrderDetailsTitle = page.locator('//span[contains(text(),"Work Order Details")]');
        this.statusOpen = page.locator('//span[contains(@class,"status active") and text()="Open"]');
        this.customerAddressHeader = (customerAddressHeader: string) => page.locator(`//div[@class="customer-address"]/child::h3[text()="${customerAddressHeader}"]`);
        this.siteNotes = (siteNotes: string) => page.locator(`//label[text()="Site Notes"]/parent::div[contains(text(),"${siteNotes}")]`);
        this.workOrderNumber = page.locator('//span[@class="wo-status wo-num ng-star-inserted"]');
        this.agreementNone = page.locator('//label[text()="Agreement"]/following::div[text()="None"]');
    }
}