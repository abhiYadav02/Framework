import { Locator, Page } from "@playwright/test";
import { locatorUtils } from "../../../utils/LocatorUtils";

/**
 * Locators for the Items List page.
 */
export class ItemsListPageLocator {
    public readonly addNewItemButton: Locator;
    public readonly pageTitle: Locator;
    public readonly itemsFilterDropdown: Locator;
    public readonly searchInput: Locator;
    public readonly itemNameLink: Locator;
    public readonly navLink: (tabName: string) => Locator;
    public readonly fileUploadInput: Locator;

    /**
     * Initializes locators for the Items List page.
     * @param page The Playwright Page object.
     */
    constructor(page: Page) {
        this.pageTitle = locatorUtils.getLocator(page, '//h1[contains(text(),"Items")]');
        this.addNewItemButton = locatorUtils.getLocator(page, '//span[@class="icon-plus"]/parent::button[ normalize-space()="Add"]');
        this.itemsFilterDropdown = locatorUtils.getLocator(page, '//select[contains(@class,"form-control custom-form-control")]');
        this.searchInput = locatorUtils.getLocator(page, '//input[@name="search"]');
        this.itemNameLink = locatorUtils.getLocator(page, '//a[@class="table-action-link item-name"]');
        this.navLink = (tabName: string) => locatorUtils.getLocator(page, `//a[contains(@class,"nav-link") and normalize-space()="${tabName}"]`);
        this.fileUploadInput = locatorUtils.getLocator(page, '//input[@class="file-upload ng-star-inserted"]');
    }
}