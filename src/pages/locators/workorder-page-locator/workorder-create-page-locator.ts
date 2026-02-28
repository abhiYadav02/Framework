import { Locator, Page } from "@playwright/test";

/**
 * Locators for the Work Order page.
 */
export class WorkorderPageLocator {
    public readonly poNumberRequiredIndicator: Locator;
    public readonly contactDescription: Locator;
    public readonly workOrderInput: (text: string) => Locator;
    public readonly textAreaInput: (text: string) => Locator;
    public readonly secondaryContactInformation: Locator;
    public readonly workOrderContactList: Locator;

    /**
     * Initializes locators for the Work Order page.
     * @param page The Playwright Page object.
     */
    constructor(page: Page) {
        this.poNumberRequiredIndicator = page.locator('//label[contains(text(),"PO Number")]/child::span[text()="*"]');
        this.contactDescription = page.locator('//input[@id="contact-description"]');
        this.workOrderInput = (text: string) => page.locator(`//label[contains(normalize-space(),"${text}")]/parent::*/descendant::input`);
        this.textAreaInput =(text: string) => page.locator(`//label[contains(text(),"${text}")]/parent::*/descendant::textarea`);
        this.secondaryContactInformation = page.locator('//div[@class="wo-list row ng-star-inserted"]/child::div');
        this.workOrderContactList = page.locator('//div[@class="wo-list row ng-star-inserted"]');
    }
}
