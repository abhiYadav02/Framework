import { Locator, Page } from "@playwright/test";
import { locatorUtils } from "../../../utils/LocatorUtils";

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
        this.listAgreementTitle = locatorUtils.getLocator(page, '//h1[contains(text(),"Agreements")]');
        this.listAgreementViewIcon = locatorUtils.getLocator(page, '//span[text()="Active"]/ancestor::tr//td/child::a/span[@class="icon icon-eye"]');
        this.agreementTabContent = (agreementLabel: string) => locatorUtils.getLocator(page, `//label[contains(text(),"${agreementLabel}")]/parent::*//input`);
        this.allAgreementsLink = locatorUtils.getLocator(page, '//a[contains(@class,"menu-link") and normalize-space()="All Agreements"]');
    }
}
