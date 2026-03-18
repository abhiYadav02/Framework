import { Page } from "@playwright/test";
import { WebActionUtil } from "../../../utils/WebActionUtil";
import { ItemsListPageLocator } from "../../locators/item-page-locator/items-list-page-locator";
import { CommonPageLocator } from "../../locators/common-page-locator";
import { timeouts } from "../../../config/timeouts-config";

/**
 * Actions for the Items List page.
 */
export class ItemsListPageAction {
    private readonly actions: WebActionUtil;
    private readonly locators: ItemsListPageLocator;
    private readonly commonPageLocators: CommonPageLocator;

    /**
     * Constructor for ItemsListPageAction
     * @param page The Playwright Page object
     */
    constructor(page: Page) {
        this.actions = WebActionUtil.getInstance();
        this.locators = new ItemsListPageLocator(page);
        this.commonPageLocators = new CommonPageLocator(page);
    }

    /**
     * Waits for the Items List page to load by checking the URL and the presence of the page title.
     */
    public async waitForItemsListPageLoad(): Promise<void> {
        await this.actions.waitForPageLoad();
        await this.actions.waitForElementVisible(this.locators.pageTitle);
        await this.actions.expectUrlContains('items/list');
    }

    /**
     * Clicks the "Add New Item" button on the Items List page.
     */
    public async clickAddNewItemButton(): Promise<void> {
        await this.waitForItemsListPageLoad();
        await this.actions.waitForElementVisible(this.locators.addNewItemButton);
        await this.actions.click(this.locators.addNewItemButton);
    }

    /**
     * Waits for the Add/Edit Item page to load by checking the presence of the "Add Item" title.
     */
    public async waitForAddEditItemPageLoad(): Promise<void> {
        await this.actions.waitForPageLoad();
        await this.actions.waitForElementVisible(this.commonPageLocators.spanNormalizeTextLocator('Add Item'));
    }

    /**
     * Selects an item from the items list using the filter dropdown.
     * @param itemName The name of the item to select from the list.
     */
    public async selectItemFromList(itemName: string): Promise<void> {
        await this.waitForAddEditItemPageLoad();
        await this.actions.selectOption(this.locators.itemsFilterDropdown, itemName);
        await this.actions.waitForPageLoad();
    }

    /**
     * Searches for an item by name using the search input on the Items List page.
     * @param itemName The name of the item to search for in the items list.
     */
    public async searchItemByName(itemName: string): Promise<void> {
        await this.waitForItemsListPageLoad();
        await this.actions.typeText(this.locators.searchInput, itemName);
        await this.actions.waitForTimeout(timeouts.medium);
    }

    /**
     * Verifies that the specified item is present in the items list by checking the text of the item name link.
     * @param expectedItemName The expected name of the item to verify in the items list.
     */
    public async verifyItemPresentInList(expectedItemName: string): Promise<void> {
        const itemLocator = this.locators.itemNameLink;
        await this.actions.waitForElementVisible(itemLocator);
        const actualItemName = await this.actions.getText(itemLocator);
        await this.actions.expectToBe(actualItemName.trim(), expectedItemName);
    }

    /**
     * Navigates to a specific tab on the items list page by clicking on the corresponding navigation link.
     * @param tabName The name of the tab to navigate to on the items list page (e.g., "Inventory", "Non-Inventory", etc.).
     */
    public async navigateToTabOnListPage(tabName: string): Promise<void> {
        const tabLocator = this.locators.navLink(tabName);
        await this.actions.waitForElementVisible(tabLocator);
        await this.actions.click(tabLocator);
    }

    /**
     * Verifies that the specified item is present on the current tab of the items list page by searching for the item and checking the text of the item name link.
     * @param expectedItemName The expected name of the item to verify on the current tab of the items list page.
     */
    public async verifyItemOnTab(expectedItemName: string): Promise<void> {
        await this.searchItemByName('');
        await this.searchItemByName(expectedItemName);
        const itemLocator = this.locators.itemNameLink;
        await this.actions.waitForElementVisible(itemLocator);
        const actualItemName = await this.actions.getText(itemLocator);
        await this.actions.expectToBe(actualItemName.trim(), expectedItemName);
    }

    /**
     * Uploads an image for the item by interacting with the file upload input on the page.
     * @param imagePath The file path of the image to be uploaded for the item.
     */
    public async uploadImage(imagePath: string): Promise<void> {
        await this.actions.uploadFile(this.locators.fileUploadInput, imagePath);
    }
}