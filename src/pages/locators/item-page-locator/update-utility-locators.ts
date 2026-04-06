import { Locator, Page } from "@playwright/test";
import { locatorUtils } from "../../../utils/LocatorUtils";

export class UpdateUtilityLocators {
    public readonly updateUtilityInput: (fieldName: string) => Locator;
    public readonly itemTypeSelect: Locator;
    public readonly vendorInput: Locator;
    public readonly tablesDataInputs: (fieldName: string) => Locator;
    public readonly vendorOption: Locator;
    public readonly categoryInput: Locator;
    public readonly selectedCategoryCheckbox: (categoryValue: string) => Locator;
    public readonly updatedInputField: (categoryValue: string, fieldName: string) => Locator;
    public readonly updateSuccessMessage: Locator;
    public readonly updatedInputFields: (fieldName: string) => Locator;

    constructor(page: Page) {
        this.updateUtilityInput = (fieldName: string) => locatorUtils.getLocator(page, `//span[text()="Selected Vendors"]/ancestor::div[contains(@class,"block")]//input[@formcontrolname="${fieldName}"]`);
        this.itemTypeSelect = locatorUtils.getLocator(page, '//select[@formcontrolname="cost_type_id"]');
        this.vendorInput = locatorUtils.getLocator(page, '//span[text()="Selected Vendors"]/following::ul//input');
        this.tablesDataInputs = (fieldName: string) => locatorUtils.getLocator(page, `//tr//td//input[@formcontrolname="${fieldName}"]`);
        this.vendorOption = locatorUtils.getLocator(page, '//ul[@role="listbox"]/li[@role="option"]/div');
        this.categoryInput = locatorUtils.getLocator(page, '//th[normalize-space()="Category"]/parent::tr//input');
        this.selectedCategoryCheckbox = (categoryValue: string) => locatorUtils.getLocator(page, `//td[normalize-space()="${categoryValue}"]/ancestor::tr//input[@type="checkbox"]`);
        this.updatedInputField = (categoryValue: string, fieldName: string) => locatorUtils.getLocator(page, `//td[normalize-space()="${categoryValue}"]/ancestor::tr//input[@formcontrolname="${fieldName}"]`);
        this.updateSuccessMessage = locatorUtils.getLocator(page, '//div[text()="Success"]/following-sibling::div[text()="Updated Successfully."]');
        this.updatedInputFields = (fieldName: string) => locatorUtils.getLocator(page, `//tr//td/following::input[@formcontrolname="${fieldName}"]`);
    }
}