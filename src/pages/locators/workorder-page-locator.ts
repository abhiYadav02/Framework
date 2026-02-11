import { Locator, Page } from "@playwright/test";

/**
 * Locators for the Work Order page.
 */
export class WorkorderPageLocator {
    public readonly poNumberRequiredIndicator: Locator;

    /**
     * Initializes locators for the Work Order page.
     * @param page The Playwright Page object.
     */
    constructor(page: Page) {
        this.poNumberRequiredIndicator = page.locator('//label[contains(text(),"PO Number")]/child::span[text()="*"]');
    }
}