import { Page } from "@playwright/test";
import { WebActionUtil } from "../../../utils/WebActionUtil";
import { CommonPageLocator } from "../../locators/common-page-locator";
import { InventoryPageLocator } from "../../locators/item-page-locator/add-items-page-locator";

export class AssemblyPageAction {
    private actions: WebActionUtil;
    private locators: InventoryPageLocator;
    private commonPageLocators: CommonPageLocator;

    constructor(page: Page) {
        this.actions = WebActionUtil.getInstance();
        this.locators = new InventoryPageLocator(page);
        this.commonPageLocators = new CommonPageLocator(page);
    }

    /**
     * Waits for the Assembly page to load by checking the URL and the presence of the "Add Item - Assembly" title.
     */
    public async waitForAssemblyPageLoad(): Promise<void> {
        await this.actions.waitForPageLoad();
        await this.actions.waitForElementVisible(this.commonPageLocators.h1TextLocator('Add Item - Assembly'));
        await this.actions.expectUrlContains('items/assembly');
    }

    /**
     * Fills the assembly item information section on the Assembly page with the provided values.
     * @param itemNameLabel The label of the item name input field
     * @param itemNameValue The value to fill the item name input field with
     * @param categoryLabel The label of the category input field
     * @param categoryValue The value to fill the category input field with
     */
    public async fillAssemblyItemInformationSection(
        itemNameLabel: string,
        itemNameValue: string,
        categoryLabel: string,
        categoryValue: string
    ): Promise<void> {
        await this.waitForAssemblyPageLoad();
        await this.actions.typeText(this.locators.getItemInputLocator(itemNameLabel), itemNameValue);
        await this.actions.waitForElementVisible(this.locators.getItemInputLocator(categoryLabel));
        await this.actions.typeText(this.locators.getItemInputLocator(categoryLabel), categoryValue);
        await this.actions.click(this.locators.dropdownOptions.first());
    }

    /**
     * Fills the sales information section on the Assembly page with the provided values.
     * @param textAreaLabel The label of the text area to fill
     * @param formControlName The form control name of the text area to fill
     * @param textValue The value to fill the text area with
     */
    public async fillSalesInformationsSection(
        textAreaLabel: string,
        formControlName: string,
        textValue: string
    ): Promise<void> {
        await this.waitForAssemblyPageLoad();
        await this.actions.typeText(this.locators.textAreaLocator(textAreaLabel, formControlName), textValue);
    }

    /**
     * Fills the add assembly items section on the Assembly page with the provided item name.
     * @param itemToAdd The name of the item to add to the assembly
     */
    public async fillAddAssemblyItemsSection(
        itemToAdd: string
    ): Promise<void> {
        await this.waitForAssemblyPageLoad();
        await this.actions.waitForElementReady(this.locators.searchSelectAssemblyInputLocator);
        await this.actions.typeText(this.locators.searchSelectAssemblyInputLocator, itemToAdd);
        await this.actions.waitForElementReady(this.locators.dropdownOptions.first());
        await this.actions.click(this.locators.dropdownOptions.first());
    }
}