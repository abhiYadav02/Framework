import { Locator, Page } from "@playwright/test";
import { locatorUtils } from "../../../utils/LocatorUtils";

/**
 * Locators for the Inventory and Non Inventory page.
 */
export class InventoryPageLocator {
    public readonly getItemInputLocator: (itemInputLabel: string) => Locator;
    public readonly costTypeSelect: Locator;
    public readonly inventoryDistributionInput: (itemInputLabel: string) => Locator;
    public readonly applySADiscountInput: (discountLabel: string) => Locator;
    public readonly textAreaLocator: (textAreaLabel: string, formControlName: string) => Locator;
    public readonly taxStatusInput: Locator;
    public readonly dropdownOptions: Locator;
    public readonly qtyAvailable: Locator;
    public readonly saveButton: Locator;
    public readonly fileUploadInput: Locator;
    public readonly assemblyOptionList: Locator;
    public readonly searchSelectAssemblyInputLocator: Locator;
    public readonly discountTypeSelect: Locator;
    public readonly activeInput: Locator;
    public readonly itemTableRows: Locator;
    public readonly addItemPrecedingRows: Locator;
    public readonly addItemButton: Locator;

    /**
     * Initializes locators for the Inventory and Non Inventory page.
     * @param page The Playwright Page object.
     */
    constructor(page: Page) {
        this.getItemInputLocator = (itemInputLabel: string) => locatorUtils.getLocator(page, `//label[contains(normalize-space(),"${itemInputLabel}")]/parent::*/descendant::input`);
        this.costTypeSelect = locatorUtils.getLocator(page, '//select[@formcontrolname="cost_type_id"]');
        this.inventoryDistributionInput = (itemInputLabel: string) => locatorUtils.getLocator(page, `//input[@formcontrolname="${itemInputLabel}"]`);
        this.applySADiscountInput = (discountLabel: string) => locatorUtils.getLocator(page, `//span[text()="${discountLabel}"]/preceding::input[@formcontrolname="sales_discounts"]`);
        this.textAreaLocator = (textAreaLabel: string, formControlName: string) => locatorUtils.getLocator(page, `//label[text()="${textAreaLabel}"]/following::textarea[@formcontrolname="${formControlName}"]`);
        this.taxStatusInput = locatorUtils.getLocator(page, '//input[@formcontrolname="tax_status"]');
        this.dropdownOptions = locatorUtils.getLocator(page, '//ul[@aria-label="Option List"]/li');
        this.qtyAvailable = locatorUtils.getLocator(page, '//label[text()="Qty Available"]/preceding-sibling::span');
        this.saveButton = locatorUtils.getLocator(page, '//input[@value="Save"]');
        this.fileUploadInput = locatorUtils.getLocator(page, '//input[@class="file-upload ng-star-inserted"]');
        this.assemblyOptionList = locatorUtils.getLocator(page, '//ul[@aria-label="Option List"]/li');
        this.searchSelectAssemblyInputLocator = locatorUtils.getLocator(page, `//div[@class="p-datatable p-component"]/descendant::input[@placeholder="Search and select"]`);
        this.discountTypeSelect = locatorUtils.getLocator(page, '//select[@formcontrolname="discount_type"]');
        this.activeInput = locatorUtils.getLocator(page, '//input[@formcontrolname="active"]');
        this.itemTableRows = locatorUtils.getLocator(page, '//span[contains(@class,"inline-block ")]/child::a');
        this.addItemPrecedingRows = locatorUtils.getLocator(page, '//span[@class="add-item"]/preceding::tr[contains(@class,"ng-star-inserted")]');
        this.addItemButton = locatorUtils.getLocator(page, '//span[@class="add-item"]');
        }
}
