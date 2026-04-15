import { Locator, Page } from "@playwright/test";
import { locatorUtils } from "../../../utils/LocatorUtils";

export class QuotePageLocator {
    public readonly quoteNumber: Locator;
    public readonly primaryQuoteTab: Locator;
    public readonly quoteName: Locator;
    public readonly allQuoteTabs: Locator;
    public readonly billToAddressField: Locator;
    public readonly statusDropdown: Locator;
    public readonly quoteActionLink: Locator;
    public readonly addItemLink: Locator;
    public readonly dialogTitle: Locator;

    constructor(page: Page) {
        this.quoteNumber = locatorUtils.getLocator(page, '//a[contains(@href,"quotes") and @class="table-action-link"]');
        this.primaryQuoteTab = locatorUtils.getLocator(page, '//li[@class="nav-item pending primary-tab ng-star-inserted active"]');
        this.quoteName = locatorUtils.getElementByRole(page, 'tab', 'tab-name');
        this.allQuoteTabs = locatorUtils.getLocator(page, '//li[contains(@class,"nav-item") and contains(@class,"primary-tab")]');
        this.billToAddressField = locatorUtils.getLocator(page, '//label[contains(text(),"Bill To Address")]/parent::*//span');
        this.statusDropdown = locatorUtils.getLocator(page, '//select[@placeholder="Status"]');
        this.quoteActionLink = locatorUtils.getLocator(page, '//a[contains(@class,"table-action-link") and contains(@class,"row-link")]');
        this.addItemLink = locatorUtils.getLocator(page, '//a[contains(@class,"underline add-item-text") and normalize-space()="Add Item"]');
        this.dialogTitle = locatorUtils.getLocator(page, '//span[contains(@class,"p-dialog-title")]');
    }
}