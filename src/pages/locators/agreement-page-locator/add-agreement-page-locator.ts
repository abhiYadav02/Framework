import { Locator, Page } from "@playwright/test";

/**
 * Locators for the Add Agreement page.
 */
export class AddAgreementPageLocator {
    public readonly addAgreementTitle: Locator;
    public readonly dateInput: (label: string) => Locator;
    public readonly addAgreementInput: (agreementLabel: string) => Locator;
    public readonly saveButton: Locator;

    /**
     * Initializes locators for the Add Agreement page.
     * @param page The Playwright Page object.
     */
    constructor(page: Page) {
        this.addAgreementTitle = page.locator('//span[contains(text(),"Add New")]/parent::h1[contains(text(),"Agreement")]');
        this.dateInput = (label: string) => page.locator(`//input[@placeholder="${label}"]`);
        this.addAgreementInput = (agreementLabel: string) => page.locator(`//label[contains(text(),"${agreementLabel}")]/parent::*//input`);
        this.saveButton = page.locator('//input[@value="Save"]');
    }
}
