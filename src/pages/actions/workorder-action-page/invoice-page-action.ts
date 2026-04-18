import { Page } from "@playwright/test";
import { WebActionUtil } from "../../../utils/WebActionUtil";
import { InvoicePageLocators } from "../../locators/workorder-page-locator/invoice-page-locator";
import { CommonPageLocator } from "../../locators/common-page-locator";
import { timeouts } from "../../../config/timeouts-config";

export class InvoicePageAction {
    private actions: WebActionUtil;
    private locators: InvoicePageLocators;
    private commonPageLocator: CommonPageLocator;

    constructor(page: Page) {
        this.actions = WebActionUtil.getInstance();
        this.locators = new InvoicePageLocators(page);
        this.commonPageLocator = new CommonPageLocator(page);
    }

    /**
     * Clicks the "Add Item" button on the Invoice page.
     */
    public async clickAddItemButton(): Promise<void> {
        await this.actions.waitForPageLoad();
        await this.actions.click(this.locators.addItemButton);
    }

    /**
     * Waits for the item search header to be visible on the Invoice page, indicating that the item search interface has loaded.
     */
    public async verifyItemSearchHeader(): Promise<void> {
        await this.actions.waitForElementVisible(this.locators.itemSearchHeader);
    }

    /**
     * Searches for an item by name in the item search input field and retrieves the name of the first item from the search results.
     * @param itemName The name of the item to search for in the item search input field.
     * @returns The name of the first item from the search results after searching for the specified item name.
     */
    public async searchAndGetFirstItemName(itemName: string): Promise<string> {
        await this.actions.clearAndTypeText(this.locators.invoiceInput("Search All Items"), itemName);
        await this.actions.waitForElementVisible(this.locators.searchItems.first());
        return await this.actions.getText(this.locators.searchItems.first());
    }

    /**
     * Searches for an item by name in the item search input field and selects the first item from the search results.
     * @param itemName The name of the item to search for and select.
     * @param firstItemName The name of the first item in the search results, which will be assigned after retrieving it from the search results.
     */
    public async selectFirstItem(): Promise<void> {
        await this.actions.waitForElementVisible(this.locators.searchItems.first());
        await this.actions.click(this.locators.searchItems.first());
        await this.actions.waitForPageLoad();
    }

    /**
     * Verifies that the item added to the invoice matches the first item from the search results by checking the item details displayed on the Invoice page.
     */
    public async verifyItemAddedToInvoice(itemName: string): Promise<void> {
        await this.actions.waitForPageLoad();
        await this.actions.waitForElementVisible(this.locators.itemDetails);
        const itemDetailsText = await this.actions.getText(this.locators.itemDetails);
        await this.actions.expectToContain(itemDetailsText.replace(/\s*\$\s*$/, '').trim(), itemName.trim());
    }

    /**
     * Clicks the "Save" button on the Invoice page.
     */
    public async clickSaveButton(): Promise<void> {
        await this.actions.waitForElementReady(this.commonPageLocator.linkTextLocator("Save"));
        await this.actions.click(this.commonPageLocator.linkTextLocator("Save"));
    }

    /**
     * Verifies that a success toast message is displayed on the Invoice page after saving, confirming that the data has been saved successfully, and waits for the toast message to disappear.
     */
    public async verifySuccessToastMessage(): Promise<void> {
        await this.actions.waitForElementVisible(this.locators.successToastMessage);
        await this.actions.expectElementVisible(this.locators.successToastMessage);
        await this.actions.waitForElementHidden(this.locators.successToastMessage);
    }

    /**
     * Verifies that the invoice tab displays the correct company name and address details by checking the "Bill To Address" section on the Invoice page.
     * @param companyName The expected company name to be displayed in the "Bill To Address" section of the invoice tab.
     * @param addressLine1 The expected address line 1 to be displayed in the "Bill To Address" section of the invoice tab.
     */
    public async verifyInvoiceTabDetails(companyName: string, addressLine1: string): Promise<void> {
        await this.actions.waitForElementVisible(this.locators.billToAddress.first());
        const billToAddressText = await this.actions.getText(this.locators.billToAddress.first());
        await this.actions.expectToContain(billToAddressText, addressLine1);
        const companyNameText = await this.actions.getInputValue(this.locators.invoiceInput("Bill To"));
        await this.actions.expectToContain(companyNameText, companyName);
    }

    /**
     * Verifies that the "Create Customer Invoice" header is displayed on the page, confirming that the user is on the correct page to create a customer invoice.
     */
    public async verifyCreateCustomerInvoiceHeader(): Promise<void> {
        const headerLocator = this.commonPageLocator.spanTextLocator("Create Customer Invoice");
        await this.actions.waitForElementVisible(headerLocator);
        await this.actions.expectElementVisible(headerLocator);
    }

    /**
     * Verifies that a success toast message confirming the creation of the customer invoice is displayed on the Invoice page, and waits for the toast message to disappear.
     */
    public async verifyCustomerInvoiceSuccessToastMessage(): Promise<void> {
        await this.actions.waitForElementVisible(this.locators.customerInvoiceSuccessToastMessage);
        await this.actions.expectElementVisible(this.locators.customerInvoiceSuccessToastMessage);
        await this.actions.waitForElementHidden(this.locators.customerInvoiceSuccessToastMessage);
    }

    /**
     * Clicks a link element identified by its text.
     */
    public async clickChangeStatusButton(): Promise<void> {
        const locator = this.commonPageLocator.linkTextLocator("Change Status");
        await this.actions.waitForElementReady(locator);
        await this.actions.click(locator);
    }

    /**
     * Waits for the "Change Status" header to be visible on the page, indicating that the change status modal has opened successfully.
     */
    public async waitForChangeStatusHeader(): Promise<void> {
        await this.actions.waitForPageLoad();
        await this.actions.waitForElementVisible(this.locators.changeStatusHeader);
    }

    /**
     * Clicks a span element identified by its text.
     * @param statusOption The text of the span element representing the status option to click on in the change status modal.
     */
    public async selectStatus(statusOption: string): Promise<void> {
        const locator = this.commonPageLocator.spanTextLocator(statusOption);
        await this.actions.waitForElementReady(locator);
        await this.actions.click(locator);
    }

    /**
     * Clicks a button element identified by its text.
     * @param statusOption  The text of the button element representing the status option to click on in the change status modal.
     */
    public async clickOnChangeStatusButton(statusOption: string): Promise<void> {
        await this.actions.waitForElementReady(this.commonPageLocator.buttonContainsTextLocator(statusOption));
        await this.actions.click(this.commonPageLocator.buttonContainsTextLocator(statusOption));
        await this.actions.waitForPageLoad();
    }

    /**
     * Verifies that the status of the invoice has been updated successfully by checking for the presence of a span element with the updated status text on the page.
     * @param statusOption The text of the span element representing the updated status to verify on the page after changing the invoice status.
     */
    public async verifyStatusUpdate(statusOption: string): Promise<void> {
        const statusLocator = this.commonPageLocator.spanTextLocator(statusOption);
        await this.actions.waitForElementVisible(statusLocator);
        await this.actions.expectElementVisible(statusLocator);
    }

    /**
     * Retrieves the total amount displayed on the Invoice page, which can be used for calculations and assertions related to the total amount after updating the quantity, rate, discount, or tax of the invoice item.
     * @returns The total amount displayed on the Invoice page as a string, which can be used to verify that the total amount is updated correctly after performing various actions on the invoice item.
     */
    public async getTotalAmount(): Promise<string> {
        await this.actions.waitForTimeout(timeouts.medium);
        const totalAmount = await this.actions.getText(this.locators.invoiceTotalAmount);
        return totalAmount.trim();
    }

    /**
     * Retrieves the rate of the invoice item displayed on the Invoice page, which can be used for calculations and assertions related to the total amount after updating the quantity or rate of the invoice item.
     * @return The rate of the invoice item as a string, which is displayed on the Invoice page and can be used to verify that the rate update has been applied correctly and that the total amount is updated accordingly.
     */
    public async getRate(): Promise<string> {
        await this.actions.waitForElementReady(this.locators.invoiceRate);
        const rate = await this.actions.getText(this.locators.invoiceRate);
        return rate.trim();
    }
    /**
     * Updates the quantity of the invoice item by clearing the existing value in the quantity input field
     * and typing a new quantity value,then waits for the page to load after updating the quantity.
     * @param newQuantity The new quantity value to be entered in the quantity input field for the invoice item.
     */
    public async updateQuantity(newQuantity: string): Promise<void> {
        await this.actions.waitForElementClickable(this.locators.invoiceQuantity);
        await this.actions.click(this.locators.invoiceQuantity);
        await this.actions.waitForElementVisible(this.locators.invoiceQuantityInput);
        await this.actions.clearAndTypeText(this.locators.invoiceQuantityInput, newQuantity);
        await this.clickSaveButton();
        await this.actions.click(this.commonPageLocator.confirmationYesButton);
        await this.actions.waitForPageLoad();
    }

    /**
     * Verifies that the total amount displayed on the Invoice page is updated correctly after changing the quantity of the invoice item, 
     * by calculating the expected total based on the updated quantity and rate, and comparing it with the actual total amount displayed on the page.
     * @param updatedQuantity The updated quantity value that was entered for the invoice item, which is used to calculate the expected total amount.
     * @param rate The rate value for the invoice item, which is used along with the updated quantity to calculate the expected total amount after the quantity update.
     */
    public async verifyTotalAmountAfterQuantityUpdate(beforeUpdatedTotalAmount: string, updatedQuantity: string, rate: string): Promise<void> {
        await this.actions.waitForTimeout(timeouts.medium);
        await this.actions.waitForElementVisible(this.locators.invoiceTotalAmount);
        const actualTotal = await this.actions.getText(this.locators.invoiceTotalAmount);
        const numericTotal = actualTotal.trim();
        const expectedTotal = `$${parseInt(updatedQuantity) * parseInt(rate)}.00`;
        await this.actions.expectToBe(numericTotal, expectedTotal);
        await this.actions.expectTextNotEquals(this.locators.invoiceTotalAmount, beforeUpdatedTotalAmount);
    }

    /**
     * Selects a discount type from the discount type dropdown on the Invoice page and waits for the dropdown options to be visible before clicking on the specified discount type option.
     * @param discountType The text of the discount type option to select from the discount type dropdown on the Invoice page, such as "Discount %" or "Discount Value".
     */
    public async slectDiscountType(discountType: string): Promise<void> {
        await this.actions.click(this.locators.selectDropdown);
        const dropdownOptionLocator = this.locators.discountOption(discountType);
        await this.actions.waitForElementVisible(dropdownOptionLocator);
        await this.actions.click(dropdownOptionLocator);
    }

    /**
     * Enters a discount value in the discount input field on the Invoice page, clicks the "Save" button to apply the discount, and waits for a short timeout to allow the page to update with the new discount value before performing any further actions or assertions.
     * @param discountValue The discount value to be entered in the discount input field on the Invoice page, which can be either a percentage value (e.g., "10" for 10%) or a fixed amount value (e.g., "20" for $20), depending on the selected discount type.
     */
    public async enterDiscountValue(discountValue: string): Promise<void> {
        await this.actions.clearAndTypeText(this.locators.discountInputLocator, discountValue);
        await this.clickSaveButton();
        await this.actions.waitForTimeout(timeouts.medium);
    }

    /**
     * Retrieves the discounted amount displayed on the Invoice page after applying a discount, which can be used for calculations and assertions related to the total amount after applying the discount.
     * @returns The discounted amount displayed on the Invoice page as a string, which can be used to verify that the discount has been applied correctly and that the total amount is updated accordingly after applying the discount.
     */
    public async getDiscountedAmount(): Promise<string> {
        await this.actions.waitForTimeout(timeouts.medium);
        const discountedAmount = await this.actions.getText(this.locators.discountApplied);
        return discountedAmount;
    }

    /**
     * Converts a currency string (e.g., "$100.00") to a numeric value (e.g., 100) by removing any non-numeric characters and parsing the remaining string as a float. This utility function can be used to facilitate calculations and comparisons of monetary values on the Invoice page, such as verifying that the total amount is updated correctly after applying a discount or updating the quantity of an invoice item.
     * @param value The currency string to be converted to a numeric value, which may include symbols like "$" and commas for thousands separators.
     * @returns The numeric value extracted from the currency string, which can be used for calculations and assertions related to monetary values on the Invoice page.
     */
    private convertCurrencyToNumber(value: string): number {
        return Number(parseFloat(value.replace(/[^0-9.-]+/g, "")).toFixed(2));
    }

    /**
     * Verifies that the total amount displayed on the Invoice page is updated correctly after applying a discount, by calculating the expected total based on the original total and the discounted amount, and comparing it with the actual total amount displayed on the page.
     * @param afterDiscountTotal The total amount displayed on the Invoice page after applying the discount, which is used to compare against the expected total amount to verify that the discount has been applied correctly.
     * @param beforeDiscountTotal The original total amount displayed on the Invoice page before applying the discount, which is used along with the discounted amount to calculate the expected total amount after the discount is applied.
     */
    public async verifyTotalAmountAfterDiscountApplied(
        afterDiscountTotal: string,
        beforeDiscountTotal: string
    ): Promise<void> {
        const before = await this.convertCurrencyToNumber(beforeDiscountTotal);
        const after = await this.convertCurrencyToNumber(afterDiscountTotal);
        const discountValue = await this.convertCurrencyToNumber(await this.getDiscountedAmount());
        const expectedTotal = before - (- discountValue);
        await this.actions.expectToBe(after, expectedTotal);
    }

    /**
     * Enables tax for the invoice item if not already enabled.
     */
    public async clickOnTaxToggle(): Promise<void> {
        await this.actions.waitForElementClickable(this.locators.invoiceTaxInput);
        await this.actions.click(this.locators.invoiceTaxInput);
    }

    /**
     * Selects a tax group from the tax group dropdown.
     * @param taxGroupName The name of the tax group to select.
     */
    public async selectTaxGroup(taxGroupName: string): Promise<void> {
        await this.actions.selectOption(this.locators.taxGroupDropdown, taxGroupName);
        await this.actions.waitForPageLoad();
    }

    /**
     * Retrieves the tax amount displayed on the Invoice page after applying a tax group.
     * @returns The tax amount
     */
    public async getTaxApplied(): Promise<string> {
        await this.actions.waitForTimeout(timeouts.medium);
        return await this.actions.getText(this.locators.taxApplied);
    }

    /**
     * Verifies that the total amount displayed on the Invoice page is updated correctly after applying a tax, by calculating the expected total based on the original total and the tax amount, and comparing it with the actual total amount displayed on the page.
     * @param beforeTaxTotal The original total amount displayed on the Invoice page before applying the tax, which is used along with the tax amount to calculate the expected total amount after the tax is applied.
     * @param taxAmount The tax amount that has been applied to the invoice, which is used to calculate the expected total amount after applying the tax.
     * @param afterTaxTotal The total amount displayed on the Invoice page after applying the tax, which is used to compare against the expected total amount to verify that the tax has been applied correctly.
     */
    public async verifyTotalAmountAfterTaxApplied(beforeTaxTotal: string, taxAmount: string, afterTaxTotal: string): Promise<void> {
        const before = await this.convertCurrencyToNumber(beforeTaxTotal);
        const after = await this.convertCurrencyToNumber(afterTaxTotal);
        const tax = await this.convertCurrencyToNumber(taxAmount);
        const expectedTotal = before + tax;
        await this.actions.expectToBe(after, expectedTotal);
    }

    /**
     * Updates the rate of the invoice item by clearing the existing value in the rate input field and typing a new rate value, then waits for the page to load after updating the rate.
     * @param newRate The new rate value to be entered in the rate input field for the invoice item.
     */
    public async updateRate(newRate: string): Promise<void> {
        await this.actions.waitForElementClickable(this.locators.invoiceRate);
        await this.actions.click(this.locators.invoiceRate);
        await this.actions.waitForElementVisible(this.locators.invoiceRateInput);
        await this.actions.clearAndTypeText(this.locators.invoiceRateInput, newRate);
        await this.clickSaveButton();
        await this.actions.waitForTimeout(timeouts.medium);
    }

    /**
     * Verifies that the total amount displayed on the Invoice page is updated correctly after changing the rate of the invoice item, by calculating the expected total based on the updated rate and quantity, and comparing it with the actual total amount displayed on the page.
     * @param beforeUpdatedTotalAmount The original total amount displayed on the Invoice page before updating the rate, which is used to compare against the expected total amount to verify that the rate update has been applied correctly.
     * @param quantity The quantity value for the invoice item, which is used along with the updated rate to calculate the expected total amount after the rate update.
     * @param updatedRate The updated rate value that was entered for the invoice item, which is used along with the quantity to calculate the expected total amount after the rate update.
     */
    public async verifyTotalAmountAfterRateUpdate(quantity: string, updatedRate: string, afterUpdatedTotalAmount: string): Promise<void> {
        const expectedTotal = `$${parseInt(quantity) * parseInt(updatedRate)}.00`;
        await this.actions.expectToBe(afterUpdatedTotalAmount, expectedTotal);
    }

    /**
     * Retrieves the quantity of the invoice item displayed on the Invoice page, which can be used for calculations and assertions related to the total amount after updating the quantity or rate of the invoice item.
     * @returns The quantity of the invoice item as a string, which is displayed on the Invoice page and can be used to verify that the quantity update has been applied correctly and that the total amount is updated accordingly.
     */
    public async getQuantity(): Promise<string> {
        const quantity = await this.actions.getText(this.locators.invoiceQuantity);
        return quantity.trim();
    }

    /**
     * Verifies that the "Calculate Labor" header is displayed on the page, confirming that the user is on the correct page to calculate labor for the invoice.
     */
    public async verifyCalculateLaborHeader(): Promise<void> {
        const headerLocator = this.commonPageLocator.spanTextLocator("Calculate Labor");
        await this.actions.waitForElementVisible(headerLocator);
        await this.actions.expectElementVisible(headerLocator);
    }

    /**
     * Enters a labor rate type in the labor rate type input field on the Invoice page, clicks the "Save" button to apply the labor rate type, and waits for the page to load after updating the labor rate type.
     * @param laborRateType The labor rate type to be entered in the labor rate type input field on the Invoice page, which can be used to specify the type of labor rate to be applied for calculating labor costs on the invoice.
     */
    public async selectLaborRateType(laborRateType: string): Promise<void> {
        await this.actions.waitForElementVisible(this.locators.laborRateTypeInput);
        await this.actions.clearInput(this.locators.laborRateTypeInput);
        await this.actions.clearAndTypeText(this.locators.laborRateTypeInput, laborRateType);
        await this.actions.click(this.commonPageLocator.spanTextLocator(laborRateType));
        await this.clickSaveButton();
        await this.actions.waitForPageLoad();
    }

    /**
     * Retrieves the total labor amount displayed on the Invoice page after applying a labor rate type, by getting the text of the element that shows the total labor amount, 
     * which can be used for further calculations or assertions to verify that the labor rate type has been applied correctly and that the total labor amount is updated accordingly.
     * @returns The total labor amount as a string, which represents the calculated labor cost that has been applied to the invoice based on the specified labor rate type, and can be used to verify the correctness of the labor rate application and the resulting total amount on the Invoice page.
     */
    public async getTotalLaborAmount(): Promise<string> {
        const totalLaborAmount = await this.actions.getText(this.locators.totalAmountCell.nth(1));
        return totalLaborAmount.trim();
    }

    /**
     * Retrieves the subtotal amount displayed on the Invoice page for tax of the invoice item.
     * @returns The subtotal amount as a string.
     */
    public async getSubtotalAmount(): Promise<string> {
        await this.actions.waitForTimeout(timeouts.large);
        const subtotalAmount = await this.actions.getText(this.locators.subtotalAmount);
        return subtotalAmount.trim();
    }

    /**
     * Retrives the item total amount displayed on the invoice page for the inovoice item.
     * @returns The item total amount as a string.
     */
    public async getItemTotalAmount(): Promise<string> {
        const itemTotalAmount = await this.actions.getText(this.locators.itemTotal.first());
        return itemTotalAmount.trim();
    }

    /**
     * Click the save button after calculating labor to save the changes and waits for the page to load.
     */
    public async saveCalculateLabor(): Promise<void> {
        await this.actions.click(this.locators.submitButton);
        await this.actions.waitForPageLoad();
    }

    /**
     * Verifies that the labor has been added to the invoice successfully by checking for the presence of a span element with the text "DT min charge" on the page, 
     * which indicates that the labor charge has been applied to the invoice.
     */
    public async verifyLaborAddedToInvoicePage(): Promise<void> {
        await this.actions.waitForElementVisible(this.commonPageLocator.spanNormalizeTextLocator("DT min charge"));
        await this.actions.expectElementVisible(this.commonPageLocator.spanNormalizeTextLocator("DT min charge"));
    }

    /**
     * Verifies that the subtotal amount displayed on the Invoice page is updated correctly after appl
     * @param subtotalAmount The subtotal amount displayed on the Invoice page after applying labour.
     * @param laborAmount The labor amount that has been applied to the invoice, which is used to calculate the expected subtotal amount after applying labor.
     * @param itemTotal The item total amount displayed on the Invoice page after applying labor.
     */
    public async verifySubTotalAfterCalculateLaborApplied(subtotalAmount: string, laborAmount: string, itemTotal: string): Promise<void> {
        const actualSubtotal = await this.convertCurrencyToNumber(itemTotal);
        const labor = await this.convertCurrencyToNumber(laborAmount);
        const subTotal = await this.convertCurrencyToNumber(subtotalAmount);
        const expectedSubtotal = subTotal - labor;
        await this.actions.expectToBe(actualSubtotal, expectedSubtotal);
    }

    /**
     * Verifies that the total amount displayed on the Invoice page is updated correctly after applying labor, 
     * by calculating the expected total based on the original total, labor amount, and tax amount, and comparing it with the actual total amount displayed on the page.
     * @param beforeLaborTotal The original total amount displayed on the Invoice page before applying labor, which is used along with the labor amount and tax amount to calculate the expected total amount after the labor is applied.
     * @param laborAmount The labor amount that has been applied to the invoice, which is used to calculate the expected total amount after applying labor.
     * @param taxApplied The tax amount that has been applied to the invoice, which is used to calculate the expected total amount after applying labor, as labor charges may also be subject to tax.
     * @param afterLaborTotal The total amount displayed on the Invoice page after applying labor, which is used to compare against the expected total amount to verify that the labor has been applied correctly and that the total amount is updated accordingly.
     */
    public async verifyTotalAmountAfterCalculateLaborApplied(
        afterLaborTotal: string,
        subtotal: string,
        taxApplied: string,
        discountedAmount: string
    ): Promise<void> {
        const after = await this.convertCurrencyToNumber(afterLaborTotal);
        const totalWithTax = await this.convertCurrencyToNumber(subtotal);
        const discounted = await this.convertCurrencyToNumber(discountedAmount);
        const tax = await this.convertCurrencyToNumber(taxApplied);
        const expectedTotal = Number((totalWithTax + tax - discounted).toFixed(2));
        await this.actions.expectToBe(after, expectedTotal);
    }

    /**
     * Verifies that the report iframe has loaded successfully by switching to the iframe, checking for its visibility, and then switching back to the default content.
     */
    public async verifyToWaitReportIframeLoad(): Promise<void> {
        await this.actions.switchToFrame(this.locators.reportIframe);
        await this.actions.waitForElementVisible(this.locators.reportIframe);
        await this.actions.waitForTimeout(timeouts.large);
        await this.actions.switchToDefaultContent();
    }

    /**
    * Verifies that the Print functionality works correctly by opening the print dialog in a new window and then closing it after verifying it has loaded.
    */
    public async verifyPrintFunctionality(): Promise<void> {
        const page = this.actions.page;
        const [newPage] = await Promise.all([
            page.waitForEvent('popup'),
            this.actions.click(this.locators.invoicePrintButton),
            this.actions.waitForElementVisible(this.locators.printButton),
            this.actions.waitForPageLoad(),
            this.actions.click(this.locators.printButton),
            this.verifyToWaitReportIframeLoad()
        ]);
        await newPage.waitForLoadState();
        await newPage.close();
    }
}
