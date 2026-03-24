import { Page } from "@playwright/test";
import { WebActionUtil } from "../../../utils/WebActionUtil";
import { CommonPageLocator } from "../../locators/common-page-locator";
import { InventoryPageLocator } from "../../locators/item-page-locator/add-items-page-locator";
import { timeouts } from "../../../config/timeouts-config";

export class PackageItemPageAction {
    private actions: WebActionUtil;
    private locators: InventoryPageLocator;
    private commonPageLocators: CommonPageLocator;

    constructor(page: Page) {
        this.actions = WebActionUtil.getInstance();
        this.locators = new InventoryPageLocator(page);
        this.commonPageLocators = new CommonPageLocator(page);
    }

    /**
     * Waits for the Package Item page to load by checking the URL and the presence of the "Add Item - Package" title.
     */
    public async waitForPackageItemPageLoad(): Promise<void> {
        await this.actions.waitForPageLoad();
        await this.actions.waitForElementVisible(this.commonPageLocators.h1TextLocator('Create Item Package'));
        await this.actions.expectUrlContains('items/package-item');
    }

    /**
     * Fills the package item information section on the Package Item page with the provided values.
     * @param textAreaLabel 
     * @param formControlName 
     * @param textValue 
     * @param packageNameLabel 
     * @param packageNameValue 
     * @param categoryLabel 
     * @param categoryValue 
     */
    public async fillPackageItemInformationsSection(
        textAreaLabel: string,
        formControlName: string,
        textValue: string,
        packageNameLabel: string,
        packageNameValue: string,
        categoryLabel: string,
        categoryValue: string
    ): Promise<void> {
        await this.waitForPackageItemPageLoad();
        await this.actions.typeText(this.locators.textAreaLocator(textAreaLabel, formControlName), textValue);
        await this.actions.typeText(this.locators.getItemInputLocator(packageNameLabel), packageNameValue);
        await this.actions.typeText(this.locators.getItemInputLocator(categoryLabel), categoryValue);
        await this.actions.click(this.locators.dropdownOptions.first());
        if (!(await this.locators.activeInput.isChecked())) {
            await this.actions.click(this.locators.activeInput);
        }
    }

    /**
     * Searches for the specified package item by name and selects it from the search results.
     * @param itemName 
     */
    public async searchAndSelectPackageItem(searchBoxLabel: string, itemName: string): Promise<void> {
        await this.actions.waitForElementVisible(this.locators.getItemInputLocator(searchBoxLabel));
        await this.actions.typeText(this.locators.getItemInputLocator(searchBoxLabel), itemName);
        await this.actions.waitForTimeout(timeouts.medium);
        await this.actions.click(this.locators.itemTableRows.first());
    }

    /**
     * Adds a package item by searching for it and selecting it from the search results, then verifies that it was added successfully.
     * @param itemName 
     */
    public async addPakageItem(searchBoxLabel: string, itemName: string): Promise<void> {
        await this.waitForPackageItemPageLoad();
        await this.actions.click(this.locators.addItemButton);
        await this.searchAndSelectPackageItem(searchBoxLabel, itemName);
        await this.verifypakageItemAddedSuccessfully();
    }

    /**
     * Verifies that the package item was added successfully by checking for the presence of the newly added item in the list of items on the page.
     */
    public async verifypakageItemAddedSuccessfully(): Promise<void> {
        await this.actions.waitForElementVisible(this.locators.addItemPrecedingRows.nth(1));
        await this.actions.expectElementVisible(this.locators.addItemPrecedingRows.nth(1));
    }
}
