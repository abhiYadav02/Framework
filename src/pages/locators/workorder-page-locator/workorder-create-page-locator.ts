import { Locator, Page } from "@playwright/test";
import { locatorUtils } from "../../../utils/LocatorUtils";

/**
 * Locators for the Work Order page.
 */
export class WorkorderPageLocator {
    public readonly poNumberRequiredIndicator: Locator;
    public readonly contactDescription: Locator;
    public readonly workOrderInput: (text: string) => Locator;
    public readonly textAreaInput: (text: string) => Locator;
    public readonly secondaryContactInformation: Locator;
    public readonly workOrderContactList: Locator;
    public readonly bookingAvilability: Locator;
    public readonly scheduleButton: Locator;
    public readonly scheduleNowButton: Locator;

    /**
     * Initializes locators for the Work Order page.
     * @param page The Playwright Page object.
     */
    constructor(page: Page) {
        this.poNumberRequiredIndicator = locatorUtils.getLocator(page, '//label[contains(text(),"PO Number")]/child::span[text()="*"]');
        this.contactDescription = locatorUtils.getLocator(page, '//input[@id="contact-description"]');
        this.workOrderInput = (text: string) => locatorUtils.getLocator(page, `//label[contains(normalize-space(),"${text}")]/parent::*/descendant::input`);
        this.textAreaInput =(text: string) => locatorUtils.getLocator(page, `//label[contains(text(),"${text}")]/parent::*/descendant::textarea`);
        this.secondaryContactInformation = locatorUtils.getLocator(page, '//div[@class="wo-list row ng-star-inserted"]/child::div');
        this.workOrderContactList = locatorUtils.getLocator(page, '//div[@class="wo-list row ng-star-inserted"]');
        this.bookingAvilability = locatorUtils.getLocator(page, '//div[@class="fc-event-title-container"]/preceding::a[@style="background-color: rgb(114, 176, 222);"]');
        this.scheduleButton = locatorUtils.getLocator(page, '//button[normalize-space()="Cancel"]/following::button[normalize-space()="Schedule"]');
        this.scheduleNowButton = locatorUtils.getLocator(page, '//button[normalize-space()="Schedule"]');
    }
}
