import { Locator, Page } from "@playwright/test";
import { locatorUtils } from "../../../utils/LocatorUtils";

/**
 * Locators for the Customer Details page.
 */
export class CustomerDetailsPageLocators {
    public readonly newWorkOrderButton: Locator;
    public readonly displayNameTitle: (displayTitle: string) => Locator;
    public readonly addressSpan: Locator;
    public readonly activeToggleLabel: Locator;
    public readonly inactiveStatusSpan: (displayTitle: string) => Locator;

    /**
     * Initializes locators for the Customer Details page.
     * @param page The Playwright Page object.
     */
    constructor(page: Page) {
        this.newWorkOrderButton = locatorUtils.getLocator(page, '//button[contains(text(),"New Work Order")]');
        this.displayNameTitle = (displayTitle: string) => locatorUtils.getLocator(page, `//div[contains(@class,"customer-profile")]/preceding::span[contains(normalize-space(),"${displayTitle}")]`);
        this.addressSpan = locatorUtils.getLocator(page, '//div[contains(@class,"pointer address")]/descendant::span');
        this.activeToggleLabel = locatorUtils.getLocator(page, '//input[@formcontrolname="active" and @id="myonoffswitch"]/following-sibling::label');
        this.inactiveStatusSpan = (displayTitle: string) => locatorUtils.getLocator(page, `//span[text()="${displayTitle}"]/following-sibling::span[contains(text(),"Inactive")]`);
    }
}
