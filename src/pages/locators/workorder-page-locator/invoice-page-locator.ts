import { Locator, Page } from "@playwright/test";

/**
 * Invoice Page Locators
 */
export class InvoicePageLocators {
    public readonly addItemButton: Locator;
    public readonly itemSearchHeader: Locator;
    public readonly invoiceInput: (inputText: string) => Locator;
    public readonly searchItems: Locator;
    public readonly itemDetails: Locator;
    public readonly successToastMessage: Locator;
    public readonly customerInvoiceSuccessToastMessage: Locator;
    public readonly billToAddress: Locator;
    public readonly changeStatusHeader: Locator;

    /**
     * Initializes locators for the Invoice page.
     * @param page The Playwright Page object.
     */
    constructor(page: Page) {
        this.addItemButton = page.locator('//span[@title="Add Item"]/following-sibling::a[normalize-space()="Add Item"]');
        this.itemSearchHeader = page.locator('//h5[text()="Item Search"]');
        this.invoiceInput = (inputText: string) => page.locator(`//label[contains(normalize-space(),"${inputText}")]/parent::*/descendant::input`);
        this.searchItems = page.locator('//span[contains(@class,"inline-block ")]/child::a');
        this.itemDetails = page.locator('//td[@class="text-left"]/descendant::span[@class="d-inline-block ng-star-inserted"]');
        this.successToastMessage = page.locator('//div[contains(@class,"p-toast-message-content")]/descendant::div[text()="Data has been saved successfully!"]');
        this.customerInvoiceSuccessToastMessage = page.locator('//div[contains(@class,"p-toast-message-content")]/descendant::div[text()="Customer invoice has been created successfully!"]');
        this.billToAddress = page.locator('//label[contains(normalize-space(),"Bill To Address")]/parent::*/descendant::span');
        this.changeStatusHeader = page.locator('//h4[contains(@class,"modal-title") and text()="Change Status"]');
    }
}
