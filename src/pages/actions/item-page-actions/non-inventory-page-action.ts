import { Page } from "@playwright/test";
import { WebActionUtil } from "../../../utils/WebActionUtil";
import { InventoryPageLocator } from "../../locators/item-page-locator/inventory-page-locator";
import { CommonPageLocator } from "../../locators/common-page-locator";

export class NonInventoryPageAction {
    private actions: WebActionUtil;
    private locators: InventoryPageLocator;
    private commonPageLocators: CommonPageLocator;

    /**
     * Constructor for NonInventoryPageAction
     * @param page  The Playwright Page object
     */
    constructor(page: Page) {
        this.actions = WebActionUtil.getInstance();
        this.locators = new InventoryPageLocator(page);
        this.commonPageLocators = new CommonPageLocator(page);
    }

    /**
     * Waits for the Non-Inventory page to load by checking the URL and the presence of the "Add Item - Non-Inventory" title.
     */
    public async waitForNonInventoryPageLoad(): Promise<void> {
        await this.actions.waitForPageLoad();
        await this.actions.waitForElementVisible(this.commonPageLocators.h1TextLocator('Add Item - Non Inventory'));
        await this.actions.expectUrlContains('items/non-inventory');
    }

    /**
     * Fills the item information section on the Non-Inventory page with the provided values.
     * @param itemNameLabel
     * @param itemNameValue 
     * @param categoryLabel 
     * @param categoryValue 
     * @param manufacturerPartNumberLabel 
     * @param manufacturerPartNumberValue 
     */
    public async fillItemInformationSection(
        itemNameLabel: string,
        itemNameValue: string,
        categoryLabel: string,
        categoryValue: string,
        manufacturerPartNumberLabel: string,
        manufacturerPartNumberValue: string
    ): Promise<void> {
        await this.waitForNonInventoryPageLoad();
        await this.actions.typeText(this.locators.getItemInputLocator(itemNameLabel), itemNameValue);
        await this.actions.typeText(this.locators.getItemInputLocator(categoryLabel), categoryValue);
        await this.actions.click(this.locators.dropdownOptions.first());
        await this.actions.typeText(this.locators.getItemInputLocator(manufacturerPartNumberLabel), manufacturerPartNumberValue);
    }

    /**
     * Fills the purchasing information section on the Non-Inventory page with the provided values.
     * @param costLabel 
     * @param costValue 
     * @param preferredVendorLabel 
     * @param preferredVendorValue 
     * @param costType 
     * @param expenseAccountLabel 
     * @param expenseAccountValue 
     * @param priceType 
     * @param textAreaLabel 
     * @param formControlName 
     * @param textValue 
     */
    public async fillNonInventoryPurchasingInformations(
        costLabel: string,
        costValue: string,
        expenseAccountLabel: string,
        expenseAccountValue: string,
        preferredVendorLabel: string,
        preferredVendorValue: string,
        costType: string,
        priceType: string,
        textAreaLabel: string,
        formControlName: string,
        textValue: string
    ): Promise<void> {
        await this.actions.typeText(this.locators.getItemInputLocator(costLabel).first(), costValue);
        await this.actions.typeText(this.locators.getItemInputLocator(expenseAccountLabel), expenseAccountValue);
        await this.actions.click(this.locators.dropdownOptions.first());
        await this.actions.typeText(this.locators.getItemInputLocator(preferredVendorLabel), preferredVendorValue);
        await this.actions.click(this.locators.dropdownOptions.first());
        await this.actions.selectOption(this.locators.costTypeSelect, costType);
        await this.actions.click(this.commonPageLocators.spanNormalizeTextLocator(priceType));
        await this.actions.typeText(this.locators.textAreaLocator(textAreaLabel, formControlName), textValue);
    }

}