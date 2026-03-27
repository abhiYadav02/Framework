import { Locator, Page } from "@playwright/test";
import { locatorUtils } from "../../../utils/LocatorUtils";

/**
 * Locators for utility buttons on the item list page.
 */
export class UtilityButtonsLocators {
    public readonly eyeButton: Locator;
    public readonly editButton: Locator;
    public readonly itemNameHeader: Locator;

    /**
     * Initializes locators for utility buttons on the item list page.
     * @param page The Playwright Page object.
     */
    constructor(page: Page) {
        this.eyeButton = locatorUtils.getLocator(page, '//tr[@class="ng-star-inserted"]/descendant::span[@class="icon icon-eye"]');
        this.editButton = locatorUtils.getLocator(page, '//input[@value="Edit" and @type="button"]');
        this.itemNameHeader = locatorUtils.getLocator(page, '//h1[@class="inline-block v-align-middle"]');
    }
}
