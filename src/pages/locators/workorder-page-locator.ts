import { Locator, Page } from "@playwright/test";

/**
 * Locators for the Work Order page.
 */
export class WorkorderPageLocator {
    public readonly poNumberRequiredIndicator: Locator;
    public readonly contactDescription: Locator;
    public readonly mobileInput: Locator;
    public readonly phoneInput: Locator;
    public readonly emailInput: Locator;

    /**
     * Initializes locators for the Work Order page.
     * @param page The Playwright Page object.
     */
    constructor(page: Page) {
        this.poNumberRequiredIndicator = page.locator('//label[contains(text(),"PO Number")]/child::span[text()="*"]');
        this.contactDescription = page.locator('//input[@id="contact-description"]');
        this.mobileInput = page.locator('//label[normalize-space()="Mobile"]/parent::*/descendant::input');
        this.phoneInput = page.locator('//label[normalize-space()="Phone"]/parent::*/descendant::input');
        this.emailInput = page.locator('//label[normalize-space()="Email"]/parent::*/descendant::input');
    }
}
