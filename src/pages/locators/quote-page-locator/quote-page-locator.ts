import { Locator, Page } from "@playwright/test";
import { locatorUtils } from "../../../utils/LocatorUtils";
import { get } from "http";

export class QuotePageLocator {
    public readonly quoteNumber: Locator;
    public readonly primaryQuoteTab: Locator;
    public readonly quoteName: (tabName: string) => Locator;
    public readonly allQuoteTabs: Locator;
    public readonly billToAddressField: Locator;
    public readonly statusDropdown: Locator;
    public readonly quoteActionLink: Locator;
    public readonly addItemLink: Locator;
    public readonly dialogTitle: Locator;
    public readonly bookingAvilability: Locator;
    public readonly scheduleButton: Locator;
    public readonly addQuoteTab: Locator;
    public readonly toggle: (toggleName: string) => Locator;
    public readonly editTabIcon: (tabName: string) => Locator;
    public readonly activeTab: (tabName: string) => Locator;
    public readonly allActiveTabs: Locator;
    public readonly tabToCopy: Locator;
    public readonly addItemRow: Locator;
    public readonly originalQuoteInput: Locator;
    public readonly quoteDetails: Locator;
    public readonly quoteStatus: Locator;

    constructor(page: Page) {
        this.quoteNumber = locatorUtils.getLocator(page, '//a[contains(@href,"quotes") and @class="table-action-link"]');
        this.primaryQuoteTab = locatorUtils.getLocator(page, '//li[@class="nav-item pending primary-tab ng-star-inserted active"]');
        this.quoteName = (tabName: string) => locatorUtils.getLocator(page, `//li[contains(@class,"nav-item")]//span[normalize-space()="${tabName}"]`);
        this.allQuoteTabs = locatorUtils.getLocator(page, '//li[contains(@class,"nav-item")]/descendant::span[@class="tab-name"]');
        this.billToAddressField = locatorUtils.getLocator(page, '//label[contains(text(),"Bill To Address")]/parent::*//span');
        this.statusDropdown = locatorUtils.getLocator(page, '//select[@placeholder="Status"]');
        this.quoteActionLink = locatorUtils.getLocator(page, '//a[contains(@class,"table-action-link") and contains(@class,"row-link")]');
        this.addItemLink = locatorUtils.getLocator(page, '//a[contains(@class,"underline add-item-text") and normalize-space()="Add Item"]');
        this.dialogTitle = locatorUtils.getLocator(page, '//span[contains(@class,"p-dialog-title")]');
        this.bookingAvilability = locatorUtils.getLocator(page, '//div[@class="fc-event-title-container"]/preceding::a[@style="background-color: rgb(114, 176, 222);"]');
        this.scheduleButton = locatorUtils.getLocator(page, '//button[normalize-space()="Schedule"]');
        this.addQuoteTab = locatorUtils.getLocator(page, '//li[contains(@class,"nav-item add-tab")]');
        this.toggle = (toggleName: string) => locatorUtils.getLocator(page, `//label[contains(text(),"${toggleName}")]/parent::*//label[@class="onoffswitch-label"]`);
        this.editTabIcon = (tabName: string) => locatorUtils.getLocator(page, `//span[normalize-space()="${tabName}"]/following::span[@class="icon-pencil"]`);
        this.activeTab = (tabName: string) => locatorUtils.getLocator(page, `//li[contains(@class,"active") and contains(@class,"nav-item")]//span[normalize-space()="${tabName}"]`);
        this.allActiveTabs = locatorUtils.getLocator(page, "//li[contains(@class,'active') and contains(@class,'nav-item')]");
        this.tabToCopy = locatorUtils.getLocator(page, '//select[@formcontrolname="tabToCopy"]');
        this.addItemRow = locatorUtils.getLocator(page, '//tr[@class="cdk-drag ng-star-inserted"]');
        this.originalQuoteInput = locatorUtils.getLocator(page, '//h5[contains(text(),"Original Quote")]/parent::*//input');
        this.quoteDetails = locatorUtils.getLocator(page, '//div[@class="panel-body"]');
        this.quoteStatus = locatorUtils.getLocator(page, '//span[contains(@class,"quote-status")]');
    }
}