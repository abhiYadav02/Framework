import { Locator, Page } from "@playwright/test";
import { locatorUtils } from "../../utils/LocatorUtils";

/**
 * Common Page Locators
 */
export class CommonPageLocator {
    public readonly titleLocator: (title: string) => Locator;
    public readonly linkLocator: (linkText: string) => Locator;
    public readonly containsTextLocator: (text: string) => Locator;
    public readonly buttonLocator: (buttonText: string) => Locator;
    public readonly divTextLocator: (divText: string) => Locator;
    public readonly spanTextLocator: (spanText: string) => Locator;
    public readonly h1titleLocator: (title: string) => Locator;
    public readonly backButton: Locator;
    public readonly labelLocator: (labelText: string) => Locator;
    public readonly confirmationYesButton: Locator;
    public readonly editButton: Locator;
    public readonly closeButton: Locator;
    public readonly sidebarMenu: (sidebarMenu: string) => Locator;
    public readonly masterMenu: (masterMenu: string) => Locator;
    public readonly editCustomerLink: Locator;
    public readonly buttonContainsTextLocator: (buttonText: string) => Locator;

    /**
     * Initializes common locators used across multiple pages.
     * @param page The Playwright Page object.
     */
    constructor(page: Page) {
        this.titleLocator = (title: string) => locatorUtils.getElementByTitle(page, title);
        this.linkLocator = (linkText: string) => locatorUtils.getLocator(page, `//a[contains(text(),"${linkText}")]`);
        this.containsTextLocator = (text: string) => locatorUtils.getElementByTextContains(page, text);
        this.buttonLocator = (buttonText: string) => locatorUtils.getElementByRole(page, 'button', buttonText);
        this.divTextLocator = (divText: string) => locatorUtils.getLocator(page, `//div[text()="${divText}"]`);
        this.spanTextLocator = (spanText: string) => locatorUtils.getLocator(page, `//span[text()="${spanText}"]`);
        this.backButton = locatorUtils.getLocator(page, '//a[contains(text(),"Back")]');
        this.labelLocator = (labelText: string) => locatorUtils.getLocator(page, `//label[text()="${labelText}"]`);
        this.confirmationYesButton = locatorUtils.getLocator(page, '//button/child::span[text()="Yes"]');
        this.editButton = locatorUtils.getLocator(page, '//button[contains(@class,"edit-cstr-btn")]');
        this.closeButton = locatorUtils.getLocator(page, '//button[@aria-label="Close"]');
        this.h1titleLocator = (title: string) => locatorUtils.getLocator(page, `//h1[contains(text(),"${title}")]`);
        this.sidebarMenu = (sidebarMenu: string) => locatorUtils.getLocator(page, `//div[@class="sidebar-wrapper"]/descendant::a[contains(text(),"${sidebarMenu}")]`);
        this.masterMenu = (masterMenu: string) => locatorUtils.getLocator(page, `//div[@class="master-menu"]/descendant::a[text()="${masterMenu}"]`);
        this.editCustomerLink = page.locator('a[title="Edit customer"]');
        this.buttonContainsTextLocator = (buttonText: string) => locatorUtils.getLocator(page, `//button[normalize-space()="${buttonText}"]`);
    }
}