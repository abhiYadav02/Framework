import { Locator, Page } from "@playwright/test";
import { locatorUtils } from "../../../utils/LocatorUtils";

/**
 * Page locator class for Service Page
 */
export class ServicePageLocator {
    public readonly serviceItemInputLocator: (itemInputLabel: string) => Locator;
    public readonly dropdownOptions: Locator;
    public readonly costTypeSelect: Locator;
    public readonly textAreaLocator: (textAreaLabel: string, formControlName: string) => Locator;
    public readonly taxStatusInput: Locator;

    /**
     * Initializes the locators for the Service Page
     * @param page - Playwright Page object to initialize locators on
     */
    constructor(page: Page) {
        this.serviceItemInputLocator = (itemInputLabel: string) => locatorUtils.getLocator(page, `//label[contains(normalize-space(),"${itemInputLabel}")]/parent::*/descendant::input`);
        this.dropdownOptions = locatorUtils.getLocator(page, '//span[@class="ng-star-inserted"]');
        this.costTypeSelect = locatorUtils.getLocator(page, '//select[@formcontrolname="cost_type_id"]');
        this.textAreaLocator = (textAreaLabel: string, formControlName: string) => locatorUtils.getLocator(page, `//label[text()="${textAreaLabel}"]/following::textarea[@formcontrolname="${formControlName}"]`);
        this.taxStatusInput = locatorUtils.getLocator(page, '//input[@formcontrolname="tax_status"]');
    }
}