import { Locator, Page } from "@playwright/test";
import { locatorUtils } from "../../../utils/LocatorUtils";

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
        this.addAgreementTitle = locatorUtils.getLocator(page, '//span[contains(text(),"Add New")]/parent::h1[contains(text(),"Agreement")]');
        this.dateInput = (label: string) => locatorUtils.getLocator(page, `//input[@placeholder="${label}"]`);
        this.addAgreementInput = (agreementLabel: string) => locatorUtils.getLocator(page, `//label[contains(text(),"${agreementLabel}")]/parent::*//input`);
        this.saveButton = locatorUtils.getLocator(page, '//input[@value="Save"]');
    }
}
