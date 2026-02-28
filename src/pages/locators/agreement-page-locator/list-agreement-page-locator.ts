import { Locator, Page } from "@playwright/test";

/**
 * Locators for the List Agreement page.
 */
export class ListAgreementPageLocator {
    public readonly listAgreementTitle: Locator;
    public readonly listAgreementViewIcon: Locator;
    public readonly agreementTabContent: (agreementLabel: string) => Locator;
    public readonly allAgreementsLink: Locator;

    /**
     * Initializes locators for the List Agreement page.
     * @param page The Playwright Page object.
     */
    constructor(page: Page) {
        this.listAgreementTitle = page.locator('//h1[contains(text(),"Agreements")]');
        this.listAgreementViewIcon = page.locator('//span[text()="Active"]/ancestor::tr//td/child::a/span[@class="icon icon-eye"]');
        this.agreementTabContent = (agreementLabel: string) => page.locator(`//label[contains(text(),"${agreementLabel}")]/parent::*//input`);
        this.allAgreementsLink = page.locator('//a[contains(@class,"menu-link") and normalize-space()="All Agreements"]');
    }
}
