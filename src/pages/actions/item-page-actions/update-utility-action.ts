import { Page } from "@playwright/test";
import { UpdateUtilityLocators } from "../../locators/item-page-locator/update-utility-locators";
import { WebActionUtil } from "../../../utils/WebActionUtil";
import { CommonPageLocator } from "../../locators/common-page-locator";
import { timeouts } from "../../../config/timeouts-config";

/**
 * This class represents the actions that can be performed on the Update Utility section of the Item List page. It provides methods to interact with the input fields, dropdowns, and other elements within the Update Utility section, allowing for updating item details such as cost, service charge, description, and more. The class utilizes locators defined in the UpdateUtilityLocators class to identify
 */
export class UpdateUtilityAction {
    private actions: WebActionUtil;
    private updateUtilityLocators: UpdateUtilityLocators;
    private commonPageLocators: CommonPageLocator;

    /**
     * Initializes the UpdateUtilityAction class with the provided Page object. It sets up the WebActionUtil instance for performing actions and initializes the UpdateUtilityLocators to access the locators for the Update Utility section.
     * @param page The Playwright Page object used to interact with the web page.
     */
    constructor(page: Page) {
        this.actions = WebActionUtil.getInstance();
        this.updateUtilityLocators = new UpdateUtilityLocators(page);
        this.commonPageLocators = new CommonPageLocator(page);
    }

    /**
     * Verifies that the Update Utility section is visible on the page. 
     * It checks for the presence of the section title and ensures that the URL contains the expected path for the Update Utility page.
     */
    public async verifyUpdateUtilitySectionVisible(): Promise<void> {
        await this.actions.waitForElementVisible(this.commonPageLocators.h1TextLocator('Update Item Costs or Sell Prices'));
        await this.actions.expectElementVisible(this.commonPageLocators.h1TextLocator('Update Item Costs or Sell Prices'));
        await this.actions.expectUrlContains('items/update-utility');
    }

    /**
     * Checks the checkbox for the specified label in the Update Utility section.
     * @param checkLabel 
     */
    public async checkItemCheckbox(checkLabel: string): Promise<void> {
        await this.actions.waitForElementVisible(this.commonPageLocators.spanNormalizeTextLocator(checkLabel));
        await this.actions.click(this.commonPageLocators.spanNormalizeTextLocator(checkLabel));
    }

    /**
     * Updates the item details using percentage values. It interacts with the checkboxes, dropdowns, and input fields to set the desired percentage for increasing or decreasing the item cost or service charge.
     * @param checkLabel The label of the checkbox to select for updating the item.
     * @param increaseOrDecreaseLabel The label of the option to select for increasing or decreasing the item details.
     * @param costOrSellPrice The label of the option to select for choosing whether to update the cost or the sell price of the item.
     * @param percentageLabel The label of the input field where the percentage value will be entered.
     * @param percentageValue The percentage value to be entered for updating the item details.
     */
    public async updateItemWithPercentage(
        checkLabel: string,
        increaseOrDecreaseLabel: string,
        costOrSellPrice: string,
        percentageLabel: string,
        percentageValue: string): Promise<void> {
        await this.actions.waitForElementVisible(this.commonPageLocators.spanNormalizeTextLocator(checkLabel));
        await this.actions.click(this.commonPageLocators.spanNormalizeTextLocator(checkLabel));
        await this.actions.waitForElementVisible(this.commonPageLocators.spanNormalizeTextLocator(increaseOrDecreaseLabel));
        await this.actions.click(this.commonPageLocators.spanNormalizeTextLocator(increaseOrDecreaseLabel));
        await this.actions.waitForElementReady(this.commonPageLocators.spanNormalizeTextLocator(costOrSellPrice));
        await this.actions.click(this.commonPageLocators.spanNormalizeTextLocator(costOrSellPrice));
        await this.actions.waitForElementVisible(this.commonPageLocators.spanNormalizeTextLocator('Percent %'));
        await this.actions.click(this.commonPageLocators.spanNormalizeTextLocator('Percent %'));
        await this.actions.waitForElementVisible(this.updateUtilityLocators.updateUtilityInput(percentageLabel));
        await this.actions.clearAndTypeText(this.updateUtilityLocators.updateUtilityInput(percentageLabel), percentageValue);
    }

    /**
     * Updates the item details using flat amount values. It interacts with the checkboxes, dropdowns, and input fields to set the desired flat amount for increasing or decreasing the item cost or service charge.
     * @param checkLabel The label of the checkbox to select for updating the item.
     * @param increaseOrDecreaseLabel The label of the option to select for increasing or decreasing the item details.
     * @param costOrSellPrice The label of the option to select for choosing whether to update the cost or the sell price of the item.
     * @param flatAmountLabel The label of the input field where the flat amount value will be entered.
     * @param flatAmountValue The flat amount value to be entered for updating the item details.
     */
    public async updateItemWithFlatAmount(
        checkLabel: string,
        increaseOrDecreaseLabel: string,
        costOrSellPrice: string,
        flatAmountLabel: string,
        flatAmountValue: string): Promise<void> {
        await this.actions.waitForElementVisible(this.commonPageLocators.spanNormalizeTextLocator(checkLabel));
        await this.actions.click(this.commonPageLocators.spanNormalizeTextLocator(checkLabel));
        await this.actions.waitForElementVisible(this.commonPageLocators.spanNormalizeTextLocator(increaseOrDecreaseLabel));
        await this.actions.click(this.commonPageLocators.spanNormalizeTextLocator(increaseOrDecreaseLabel));
        await this.actions.waitForElementReady(this.commonPageLocators.spanNormalizeTextLocator(costOrSellPrice));
        await this.actions.click(this.commonPageLocators.spanNormalizeTextLocator(costOrSellPrice));
        await this.actions.waitForElementVisible(this.commonPageLocators.spanNormalizeTextLocator('Dollar Amount $'));
        await this.actions.click(this.commonPageLocators.spanNormalizeTextLocator('Dollar Amount $'));
        await this.actions.waitForElementVisible(this.updateUtilityLocators.updateUtilityInput(flatAmountLabel));
        await this.actions.clearAndTypeText(this.updateUtilityLocators.updateUtilityInput(flatAmountLabel), flatAmountValue);
    }

    /**
     * Selects the item type from the dropdown in the Update Utility section. It waits for the dropdown to be visible and then selects the specified item type option.
     * @param itemType The item type to select.
     */
    public async selectItemType(itemType: string): Promise<void> {
        await this.actions.waitForElementVisible(this.updateUtilityLocators.itemTypeSelect);
        await this.actions.selectOption(this.updateUtilityLocators.itemTypeSelect, itemType);
    }

    /**
     * Selects the vendor option in the Update Utility section. Depending on the vendorName provided, it either types in the vendor name and selects it from the dropdown for "Selected Vendors" or clicks on the "All Vendors" option.
     * @param vendorName The name of the vendor selection option, either "Selected Vendors" or "All Vendors".
     * @param vendorOption The vendor name to select when the vendorName is "Selected Vendors". This parameter is ignored when vendorName is "All Vendors".
     */
    public async selectVendor(vendorName: string, vendorOption: string): Promise<void> {
        switch (vendorName) {
            case 'Selected Vendors':
                await this.actions.waitForElementVisible(this.updateUtilityLocators.vendorInput);
                await this.actions.typeText(this.updateUtilityLocators.vendorInput, vendorOption);
                await this.actions.waitForElementVisible(this.updateUtilityLocators.vendorOption.first());
                await this.actions.click(this.updateUtilityLocators.vendorOption.first());
                break;
            case 'All Vendors':
                await this.actions.waitForElementVisible(this.commonPageLocators.spanNormalizeTextLocator('All Vendors'));
                await this.actions.click(this.commonPageLocators.spanNormalizeTextLocator('All Vendors'));
                break;
        }
    }

    /**
     * Selects all categories by clicking on the category input field in the Update Utility section. It waits for the category input to be visible and then clicks on it to select all categories for the update action.
     */
    public async selectAllCategory(): Promise<void> {
        await this.actions.waitForElementVisible(this.updateUtilityLocators.categoryInput);
        await this.actions.click(this.updateUtilityLocators.categoryInput);
    }

    /**
     * Selects a specific category by clicking on the corresponding checkbox in the Update Utility section. It waits for the checkbox associated with the provided category value to be visible and then clicks on it to select that category for the update action.
     * @param categoryValue The value of the category to select, which corresponds to the text in the category column of the item list. The method will find the checkbox for that category and click it to select it for the update action.
     */
    public async selectCategory(categoryValue: string): Promise<void> {
        await this.actions.waitForElementVisible(this.updateUtilityLocators.selectedCategoryCheckbox(categoryValue));
        await this.actions.click(this.updateUtilityLocators.selectedCategoryCheckbox(categoryValue));
    }

    /**
     * Clicks the "Process" button in the Update Utility section to apply the updates. It waits for the button to be visible and then clicks it to trigger the update action.
     */
    public async clickProcessButton(): Promise<void> {
        await this.actions.waitForElementVisible(this.commonPageLocators.buttonContainsTextLocator('Process'));
        await this.actions.click(this.commonPageLocators.buttonContainsTextLocator('Process'));
        await this.actions.waitForElementVisible(this.commonPageLocators.confirmationYesButton);
        await this.actions.click(this.commonPageLocators.confirmationYesButton);
    }

    /**
     * Verifies that the item has been updated successfully by checking for the presence of a success toast message with the text "Updated Successfully." after clicking the "Process" button in the Update Utility section.
     */
    public async verifyItemUpdateSuccessfully(): Promise<void> {
        await this.actions.waitForElementVisible(this.updateUtilityLocators.updateSuccessMessage);
        await this.actions.expectElementVisible(this.updateUtilityLocators.updateSuccessMessage);
        await this.actions.click(this.commonPageLocators.successToastCloseButton);
        await this.actions.waitForElementHidden(this.updateUtilityLocators.updateSuccessMessage);
    }

    /**
     * Verifies that the updated value is reflected correctly in the item list table for the specified category and field. 
     * It waits for the updated input field to be visible, checks that it is visible, and then retrieves all input fields for the specified field name to verify that their values match the expected updated value.
     * @param categoryValue The value of the category for which the item was updated. This is used to locate the specific row in the item list table that corresponds to that category.
     * @param fieldName The name of the field that was updated (e.g., "cost", "service_charge"). This is used to locate the specific input fields in the item list table that correspond to that field.
     * @param expectedValue The expected value that should be present in the input fields for the specified category and field after the update action has been performed. The method will verify that the actual values in the input fields match this expected value, confirming that the update was successful and reflected correctly in the item list.
     */
    public async verifyUpdatedValueInTable(categoryValue: string, fieldName: string, expectedValue: string): Promise<void> {
        await this.actions.waitForElementVisible(this.updateUtilityLocators.updatedInputField(categoryValue, fieldName));
        await this.actions.expectElementVisible(this.updateUtilityLocators.updatedInputField(categoryValue, fieldName));
        const inputFields = this.updateUtilityLocators.updatedInputFields(fieldName);
        const count = await inputFields.count();
        const expectedNormalized = parseFloat(expectedValue).toFixed(2);
        for (let i = 0; i < count; i++) {
            const inputValue = await this.actions.getInputValue(inputFields.nth(i));
            const actualNormalized = parseFloat(inputValue).toFixed(2);
            await this.actions.expectToBe(actualNormalized, expectedNormalized);
        }
    }
}
