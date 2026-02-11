import { Locator, Page } from "@playwright/test";
import { locatorUtils } from "../../../utils/LocatorUtils";

/**
 * Locators for the Customer List page.
 */
export class CustomerListPageLocators {
    public readonly customerRowByName: (customerName: string) => Locator;
    public readonly searchInput: Locator;
    public readonly printButton1: Locator;
    public readonly printButton2: Locator;
    public readonly exportButton: Locator;

    /**
     * Initializes locators for the Customer List page.
     * @param page The Playwright Page object.
     */
    constructor(page: Page) {
        this.customerRowByName = (customerName: string) => page.locator('a.customer-name').filter({ hasText: customerName });
        this.searchInput = locatorUtils.getLocator(page, 'input[placeholder="Search By Name, Address"]');
        this.printButton2 = locatorUtils.getLocator(page, '//button[text()="Print"]');
        this.printButton1 = locatorUtils.getLocator(page, '//button[contains(@class,"btn medium-btn print-export") and contains(text(),"Print")]');
        this.exportButton = locatorUtils.getLocator(page, '//button[contains(@class,"btn medium-btn print-export") and contains(text(),"Export")]');
    }
}
