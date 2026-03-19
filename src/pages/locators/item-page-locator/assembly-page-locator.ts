import { Locator, Page } from "@playwright/test";
import { locatorUtils } from "../../../utils/LocatorUtils";

/**
 * Page locator class for Assembly Page
 */
export class AssemblyPageLocator {
    public readonly assemblyItemInputLocator: (itemInputLabel: string) => Locator;
    public readonly textAreaLocator: (textAreaLabel: string, formControlName: string) => Locator;
    public readonly searchSelectInputLocator: () => Locator;
    public readonly optionListLocator: () => Locator;
    public readonly dropdownOptions: Locator;

    /**
     * Initializes the locators for the Assembly Page
     * @param page 
     */
    constructor(page: Page) {
        this.assemblyItemInputLocator = (itemInputLabel: string) => locatorUtils.getLocator(page, `//label[contains(normalize-space(),"${itemInputLabel}")]/parent::*/descendant::input`);
        this.textAreaLocator = (textAreaLabel: string, formControlName: string) => locatorUtils.getLocator(page, `//label[text()="${textAreaLabel}"]/following::textarea[@formcontrolname="${formControlName}"]`);
        this.searchSelectInputLocator = () => locatorUtils.getLocator(page, `//div[@class="p-datatable p-component"]/descendant::input[@placeholder="Search and select"]`);
        this.optionListLocator = () => locatorUtils.getLocator(page, `//ul[@aria-label="Option List"]/li`);
        this.dropdownOptions = locatorUtils.getLocator(page, '//span[@class="ng-star-inserted"]');
    }
}
