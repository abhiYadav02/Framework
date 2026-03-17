import { Locator, Page } from "@playwright/test";
import { locatorUtils } from "../../../utils/LocatorUtils";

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
    public readonly invoiceQuantity: Locator;
    public readonly invoiceQuantityInput: Locator;
    public readonly invoiceRate: Locator;
    public readonly invoiceRateInput: Locator;
    public readonly invoiceTotalAmount: Locator;
    public readonly invoiceTaxInput: Locator;
    public readonly selectDropdown: Locator;
    public readonly discountInputLocator: Locator;
    public readonly discountApplied: Locator;
    public readonly discountOption: (discountType: string) => Locator;
    public readonly taxGroupDropdown: Locator;
    public readonly taxApplied: Locator;
    public readonly laborRateTypeInput: Locator;
    public readonly totalAmountCell: Locator;
    public readonly submitButton: Locator;
    public readonly subtotalAmount: Locator;
    public readonly itemTotal: Locator;
    public readonly invoicePrintButton: Locator;
    public readonly printButton: Locator;
    public readonly reportIframe: Locator;

    /**
     * Initializes locators for the Invoice page.
     * @param page The Playwright Page object.
     */
    constructor(page: Page) {
        this.addItemButton = locatorUtils.getLocator(page, '//span[@title="Add Item"]/following-sibling::a[normalize-space()="Add Item"]');
        this.itemSearchHeader = locatorUtils.getLocator(page, '//h5[text()="Item Search"]');
        this.invoiceInput = (inputText: string) => locatorUtils.getLocator(page, `//label[contains(normalize-space(),"${inputText}")]/parent::*/descendant::input`);
        this.searchItems = locatorUtils.getLocator(page, '//span[contains(@class,"inline-block ")]/child::a');
        this.itemDetails = locatorUtils.getLocator(page, '//td[@class="text-left"]/descendant::span[@class="d-inline-block ng-star-inserted"]');
        this.successToastMessage = locatorUtils.getLocator(page, '//div[contains(@class,"p-toast-message-content")]/descendant::div[text()="Data has been saved successfully!"]');
        this.customerInvoiceSuccessToastMessage = locatorUtils.getLocator(page, '//div[contains(@class,"p-toast-message-content")]/descendant::div[text()="Customer invoice has been created successfully!"]');
        this.billToAddress = locatorUtils.getLocator(page, '//label[contains(normalize-space(),"Bill To Address")]/parent::*/descendant::span');
        this.changeStatusHeader = locatorUtils.getLocator(page, '//h4[contains(@class,"modal-title") and text()="Change Status"]');
        this.invoiceQuantity = locatorUtils.getLocator(page, '//td[contains(@class,"p-element text-right invoice-qty")]//div[@class="ng-star-inserted"]');
        this.invoiceQuantityInput = locatorUtils.getLocator(page, '//td[contains(@class,"p-element text-right invoice-qty")]//input');
        this.invoiceRate = locatorUtils.getLocator(page, '//td[contains(@class,"p-element text-right cell-rate")]');
        this.invoiceRateInput = locatorUtils.getLocator(page, '//td[contains(@class,"p-element text-right cell-rate")]//input');
        this.invoiceTotalAmount = locatorUtils.getLocator(page, '//td[normalize-space()="Total"]/following::td[contains(@class,"txt-bold")]');
        this.invoiceTaxInput = locatorUtils.getLocator(page, '//input[@id="tax_editable0"]/parent::div');
        this.selectDropdown = locatorUtils.getLocator(page, '//div[contains(@class,"select-discount")]//span');
        this.discountInputLocator = locatorUtils.getLocator(page, '//div[@class="dicount-val"]//input');
        this.discountApplied = locatorUtils.getLocator(page, '//div[@class="disc-applied"]');
        this.discountOption = (discountType: string) => locatorUtils.getLocator(page, `//li[@aria-label="${discountType}"]`);
        this.taxGroupDropdown = locatorUtils.getLocator(page, '//select[@id="taxgroup"]');
        this.taxApplied = locatorUtils.getLocator(page, '//div[@class="tax-applied"]');
        this.laborRateTypeInput = locatorUtils.getLocator(page, '//span[text()="Calculate Labor"]/following::label[contains(text(),"Labor Rate Type")]/parent::*/descendant::input');
        this.totalAmountCell = locatorUtils.getLocator(page, '//td[text()="Total"]/following-sibling::td[@class="amount"]');
        this.submitButton = locatorUtils.getLocator(page, '//button[@type="submit"]');
        this.subtotalAmount = locatorUtils.getLocator(page, '//td[text()="Subtotal"]/following-sibling::td');
        this.itemTotal = locatorUtils.getLocator(page, '//td[@class="text-right"]/div');
        this.invoicePrintButton = locatorUtils.getLocator(page, '//span[contains(@class,"icon icon-printer")]');
        this.printButton = locatorUtils.getLocator(page, '//button[@label="Print" and contains(text(),"Print")]');
        this.reportIframe = locatorUtils.getLocator(page, 'iframe[title="report"]');
    }
}
