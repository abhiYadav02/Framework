import { Page } from "@playwright/test";
import { UtilityButtonsLocators } from "../../locators/item-page-locator/utility-buttons.locators";
import { WebActionUtil } from "../../../utils/WebActionUtil";
import { InventoryPageLocator } from "../../locators/item-page-locator/add-items-page-locator";
import { timeouts } from "../../../config/timeouts-config";

export class UtilityButtonsActions {
    private actions: WebActionUtil;
    private utilityButtonsLocators: UtilityButtonsLocators;
    private inventoryPageLocator: InventoryPageLocator;

    /**
     * Initializes the UtilityButtonsActions class with the provided Playwright Page object.
     * @param page The Playwright Page object used to initialize locators and actions.
     */
    constructor(page: Page) {
        this.actions = WebActionUtil.getInstance();
        this.utilityButtonsLocators = new UtilityButtonsLocators(page);
        this.inventoryPageLocator = new InventoryPageLocator(page);
    }

    /**
     * Clicks the first eye button on the item page after ensuring it is visible.
     */
    public async clickFirstEyeButton(): Promise<void> {
        await this.actions.waitForElementVisible(this.utilityButtonsLocators.eyeButton.first());
        await this.actions.click(this.utilityButtonsLocators.eyeButton.first());
    }

    /**
     * Clicks the edit button on the item page after ensuring it is visible.
     */
    public async clickEditButton(): Promise<void> {
        await this.actions.waitForElementVisible(this.utilityButtonsLocators.editButton);
        await this.actions.click(this.utilityButtonsLocators.editButton);
    }

    /**
     * Gets the text of the item name header after ensuring it is visible.
     * @returns A promise resolving to the text of the item name header.
     */
    public async getItemNameHeaderText(): Promise<string> {
        await this.actions.waitForElementVisible(this.utilityButtonsLocators.itemNameHeader);
        return await this.actions.getText(this.utilityButtonsLocators.itemNameHeader);
    }

    /**
     * Updates the value of an input field on the item page.
     * @param fieldName The name of the field to update.
     * @param value The new value for the field.
     */
    public async updateInputField(fieldName: string, value: string): Promise<void> {
        const inputLocator = this.inventoryPageLocator.getItemInputLocator(fieldName).first();
        await this.actions.waitForElementVisible(inputLocator);
        await this.actions.waitForTimeout(timeouts.medium);
        await this.actions.clearInput(inputLocator);
        await this.actions.typeText(inputLocator, value);
        await this.actions.waitForTimeout(timeouts.medium);
    }

    /**
     * Updates the value of a text area field on the item page.
     * @param textAreaLabel The label of the text area to update.
     * @param formControlName The form control name associated with the text area.
     * @param value The new value for the text area field.
     */
    public async updateTextAreaField(textAreaLabel: string, formControlName: string, value: string): Promise<void> {
        const textAreaLocator = this.inventoryPageLocator.textAreaLocator(textAreaLabel, formControlName);
        await this.actions.waitForElementVisible(textAreaLocator);
        await this.actions.waitForTimeout(timeouts.medium);
        await this.actions.clearAndTypeText(textAreaLocator, value);
        await this.actions.waitForTimeout(timeouts.medium);
        await this.actions.waitForTimeout(timeouts.medium);
    }

    /**
     * Updates fields on the item page based on the item type determined from the header text. It updates the cost for inventory and non-inventory items, service charge for service items, and description for flat rate, package, assembly, discount, and subtotal items.
     * @param cost The new cost value for inventory and non-inventory items.
     * @param serviceCharge The new service charge value for service items.
     * @param description The new description value for flat rate, package, assembly, discount, and subtotal items.
     */
    public async updateFieldsInEditMode(cost: string, serviceCharge: string, description: string): Promise<void> {
        const normalizedHeader = await this.getNormalizedHeader();
        switch (normalizedHeader) {
            case "Inventory":
                await this.actions.waitForPageLoad();
                await this.updateInputField('Cost', cost);
                break;
            case "Non Inventory":
                await this.actions.waitForPageLoad();
                await this.updateInputField('Cost', cost);
                break;
            case "service":
                await this.actions.waitForPageLoad();
                await this.updateInputField('Service Charge', serviceCharge);
                break;
            case "Flat Rate":
                await this.actions.waitForPageLoad();
                await this.updateTextAreaField('Description on Sales Form', 'sales_description', description);
                break;
            case "Package":
                await this.actions.waitForPageLoad();
                await this.updateTextAreaField('Description', 'sales_description', description);
                break;
            case "Assembly":
                await this.actions.waitForPageLoad();
                await this.updateTextAreaField('Description on Sales Form', 'sales_description', description);
                break;
            case "Discount":
                await this.actions.waitForPageLoad();
                await this.updateTextAreaField('Purchase Information', 'purchase_description', description);
                break;
            case "subtotal":
                await this.actions.waitForPageLoad();
                await this.updateTextAreaField('Description', 'sales_description', description);
                break;
            default:
                throw new Error(`Unsupported header name: ${normalizedHeader}`);
        }
    }

    /**
     * Retrieves and normalizes the item type from the header text by splitting it on " - " and trimming whitespace. This is used to determine which fields to verify based on the item type.
     * @returns A promise resolving to the normalized header text representing the item type.
     */
    private async getNormalizedHeader(): Promise<string> {
        const headerName = (await this.getItemNameHeaderText()).trim();
        return headerName
            .replace(/^(View|Edit)\s+Item\s*-?\s*/i, '') // removes "View Item" or "Edit Item" with optional "-"
            .trim();
    }

    /**
     * Verifies that the fields on the item page have been updated with the expected values based on the item type determined from the header text.
     * @param cost The expected cost value for inventory and non-inventory items.
     * @param serviceCharge The expected service charge value for service items.
     * @param description The expected description value for flat rate, package, assembly, discount, and subtotal items.
     */
    public async verifyFieldsUpdated(cost: string, serviceCharge: string, description: string): Promise<void> {
        const normalizedHeader = await this.getNormalizedHeader();
        switch (normalizedHeader) {
            case "Inventory":
                await this.actions.waitForTimeout(timeouts.medium);
                const actualCost = await this.actions.getInputValue(this.inventoryPageLocator.getItemInputLocator('Cost').first());
                await this.actions.expectToBe(actualCost, `${cost}00`);
                break;
            case "Non Inventory":
                await this.actions.waitForTimeout(timeouts.medium);
                const actualNonInventoryCost = await this.actions.getInputValue(this.inventoryPageLocator.getItemInputLocator('Cost').first());
                await this.actions.expectToBe(actualNonInventoryCost, `${cost}00`);
                break;
            case "service":
                await this.actions.waitForTimeout(timeouts.medium);
                const actualServiceCharge = await this.actions.getInputValue(this.inventoryPageLocator.getItemInputLocator('Service Charge').first());
                await this.actions.expectToBe(`${actualServiceCharge}00`, `${serviceCharge}00`);
                break;
            case "Flat Rate":
                await this.actions.waitForPageLoad();
                const actualFlatRateDescription = await this.actions.getInputValue(this.inventoryPageLocator.textAreaLocator('Description on Sales Form', 'sales_description'));
                await this.actions.expectToBe(actualFlatRateDescription, description);
                break;
            case "Package":
                await this.actions.waitForPageLoad();
                const actualPackageDescription = await this.actions.getInputValue(this.inventoryPageLocator.textAreaLocator('Description', 'sales_description'));
                await this.actions.expectToBe(actualPackageDescription, description);
                break;
            case "Assembly":
                await this.actions.waitForPageLoad();
                const actualAssemblyDescription = await this.actions.getInputValue(this.inventoryPageLocator.textAreaLocator('Description on Sales Form', 'sales_description'));
                await this.actions.expectToBe(actualAssemblyDescription, description);
                break;
            case "Discount":
                await this.actions.waitForPageLoad();
                const actualDiscountDescription = await this.actions.getInputValue(this.inventoryPageLocator.textAreaLocator('Purchase Information', 'purchase_description'));
                await this.actions.expectToBe(actualDiscountDescription, description);
                break;
            case "subtotal":
                await this.actions.waitForPageLoad();
                const actualSubtotalDescription = await this.actions.getInputValue(this.inventoryPageLocator.textAreaLocator('Description', 'sales_description'));
                await this.actions.expectToBe(actualSubtotalDescription, description);
                break;
            default:
                throw new Error(`Unsupported header name: ${normalizedHeader}`);
        }
    }
}
