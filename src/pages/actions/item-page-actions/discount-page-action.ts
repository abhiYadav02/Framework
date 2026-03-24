import { Page } from "@playwright/test";
import { WebActionUtil } from "../../../utils/WebActionUtil";
import { CommonPageLocator } from "../../locators/common-page-locator";
import { InventoryPageLocator } from "../../locators/item-page-locator/add-items-page-locator";

export class DiscountPageAction {
    private actions: WebActionUtil;
    private locators: InventoryPageLocator;
    private commonPageLocators: CommonPageLocator;

    constructor(page: Page) {
        this.actions = WebActionUtil.getInstance();
        this.locators = new InventoryPageLocator(page);
        this.commonPageLocators = new CommonPageLocator(page);
    }

    /**
     * Waits for the Discount page to load by checking the URL and the presence of the "Add Item - Discount" title.
     */
    public async waitForDiscountPageLoad(): Promise<void> {
        await this.actions.waitForPageLoad();
        await this.actions.waitForElementVisible(this.commonPageLocators.h1TextLocator('Add Item - Discount'));
        await this.actions.expectUrlContains('items/discount');
    }

    /**
     * Fills the discount item information section on the Discount page with the provided values.
     * @param itemNameLabel
     * @param itemNameValue 
     * @param categoryLabel 
     * @param categoryValue 
     */
    public async fillDiscountItemInformationSection(
        itemNameLabel: string,
        itemNameValue: string,
        categoryLabel: string,
        categoryValue: string
    ): Promise<void> {
        await this.waitForDiscountPageLoad();
        await this.actions.typeText(this.locators.getItemInputLocator(itemNameLabel), itemNameValue);
        await this.actions.typeText(this.locators.getItemInputLocator(categoryLabel), categoryValue);
        await this.actions.click(this.locators.dropdownOptions.first());
    }

    /**
     * Fills the discount information section on the Discount page with the provided values.
     * @param textAreaLabel
     * @param formControlName 
     * @param textValue 
     * @param dicountLabel 
     * @param discountValue 
     * @param discountType 
     * @param accontTypeLabel 
     * @param accountTypeValue 
     * @param costType 
     */
    public async fillDiscountInformationsSection(
        textAreaLabel: string,
        formControlName: string,
        textValue: string,
        dicountLabel: string,
        discountValue: string,
        discountType: string,
        accontTypeLabel: string,
        accountTypeValue: string,
        costType: string
    ): Promise<void> {
        await this.waitForDiscountPageLoad();
        await this.actions.typeText(this.locators.textAreaLocator(textAreaLabel, formControlName), textValue);
        await this.actions.typeText(this.locators.getItemInputLocator(dicountLabel), discountValue);
        await this.actions.selectOption(this.locators.discountTypeSelect, discountType);
        await this.actions.typeText(this.locators.getItemInputLocator(accontTypeLabel), accountTypeValue);
        await this.actions.click(this.locators.dropdownOptions.first());
        await this.actions.selectOption(this.locators.costTypeSelect, costType);
        await this.actions.click(this.locators.taxStatusInput);
    }
}