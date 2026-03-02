import { Locator, Page } from "@playwright/test";
import { locatorUtils } from "../../utils/LocatorUtils";

/**
 * Home Page Locators
 */
export class HomePageLocators {
    public readonly web_user_block: Locator;
    public readonly blockByTitle: (title: string) => Locator;
    public readonly mobile_user_block: Locator;
    public readonly logout: Locator;
    public readonly master_menu: (menuTitle: string) => Locator;
    public readonly accept_button: Locator;

    /**
     * Initializes locators for the Home page.
     * @param page  The Playwright Page object.
     */
    constructor(page: Page) {
        this.web_user_block = locatorUtils.getLocator(page, '.user-name.inline-block.v-align-middle');
        this.mobile_user_block = locatorUtils.getLocator(page, '//div[contains(@class,"user-photo small v-align-middle mr")]');
        this.blockByTitle = (title: string) => locatorUtils.getElementByTitle(page, title);
        this.logout = locatorUtils.getLocator(page, 'li[aria-label="Logout"]');
        this.master_menu = (menuTitle: string) => locatorUtils.getLocator(page, `[class="sidebar-nav"] li[title="${menuTitle}"]`);
        this.accept_button = locatorUtils.getLocator(page, '//button[contains(@class,"accept-btn")]');
    }
}