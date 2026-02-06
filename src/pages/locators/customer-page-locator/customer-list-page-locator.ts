import { Locator, Page } from "@playwright/test";
import { locatorUtils } from "../../../utils/LocatorUtils";

/**
 * Locators for the Customer List page.
 */
export class CustomerListPageLocators {
    public readonly customerRowByName: (customerName: string) => Locator;
    public readonly searchInput: Locator;

    /**
     * Initializes locators for the Customer List page.
     * @param page The Playwright Page object.
     */
    constructor(page: Page) {
        this.customerRowByName = (customerName: string) => locatorUtils.getLocator(page, `//tr/descendant::td/descendant::a/child::span[text()="${customerName}"]`);
        this.searchInput = locatorUtils.getLocator(page, 'input[placeholder="Search By Name, Address"]');
    }
}