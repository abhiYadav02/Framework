import { Locator, Page } from "@playwright/test";
import { locatorUtils } from "../../utils/LocatorUtils";

/**
 * Home Page Locators
 */
export class HomePageLocators {
    public readonly user_block: Locator;
    public readonly blockByTitle: (title: string) => Locator;

    constructor(page: Page) {
        this.user_block = locatorUtils.getLocator(page, '.user-name.inline-block.v-align-middle');
        this.blockByTitle = (title: string) => locatorUtils.getElementByTitle(page, title);
    }
}