import { Page } from "@playwright/test";
import { WebActionUtil } from "../../../utils/WebActionUtil";
import { InventoryPageLocator } from "../../locators/item-page-locator/add-items-page-locator";
import { CommonPageLocator } from "../../locators/common-page-locator";

export class SubtotalPageAction {
    private actions: WebActionUtil;
    private locators: InventoryPageLocator;
    private commonPageLocators: CommonPageLocator;

    constructor(page: Page) {
        this.actions = WebActionUtil.getInstance();
        this.locators = new InventoryPageLocator(page);
        this.commonPageLocators = new CommonPageLocator(page);
    }

    /**
     * Waits for the Subtotal page to load by checking the URL and the presence of the "Add Item - Subtotal" title.
     */
    public async waitForSubtotalPageLoad(): Promise<void> {
        await this.actions.waitForPageLoad();
        await this.actions.waitForElementVisible(this.commonPageLocators.h1TextLocator('Add Item - subtotal'));
        await this.actions.expectUrlContains('items/subtotal');
    }

    /**
     * Fills the subtotal item information section on the Subtotal page with the provided values.
     * @param itemNameLabel 
     * @param itemNameValue 
     */
    public async fillSubtotalItemInformationSection(
        itemNameLabel: string,
        itemNameValue: string
    ): Promise<void> {
        await this.waitForSubtotalPageLoad();
        await this.actions.typeText(this.locators.getItemInputLocator(itemNameLabel), itemNameValue);
    }

    /**
     * Fills the subtotal information section on the Subtotal page with the provided values.
     * @param textAreaLabel 
     * @param formControlName 
     * @param textValue 
     */
    public async fillSubtotalInformationsSection(
        textAreaLabel: string,
        formControlName: string,
        textValue: string
    ): Promise<void> {
        await this.waitForSubtotalPageLoad();
        await this.actions.typeText(this.locators.textAreaLocator(textAreaLabel, formControlName), textValue);
    }
}
