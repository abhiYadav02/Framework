import { Page } from "@playwright/test";
import { WebActionUtil } from "../../../utils/WebActionUtil";
import { InvoicePageLocators } from "../../locators/workorder-page-locator/invoice-page-locator";
import { CommonPageLocator } from "../../locators/common-page-locator";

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
        await this.actions.expectTextEquals(this.locators.itemDetails, itemName + " $");
    }

    /**
     * Clicks the "Save" button on the Invoice page.
     */
    public async clickSaveButton(): Promise<void> {
        await this.actions.click(this.commonPageLocator.linkLocator("Save"));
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
        const locator = this.commonPageLocator.linkLocator("Change Status");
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
        await this.actions.click(locator);
    }

    /**
     * Clicks a button element identified by its text.
     * @param statusOption  The text of the button element representing the status option to click on in the change status modal.
     */
    public async clickOnChangeStatusButton(statusOption: string): Promise<void> {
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
}
