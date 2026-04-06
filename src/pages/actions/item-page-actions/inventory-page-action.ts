import { Page } from "@playwright/test";
import { WebActionUtil } from "../../../utils/WebActionUtil";
import { InventoryPageLocator } from "../../locators/item-page-locator/add-items-page-locator";
import { CommonPageLocator } from "../../locators/common-page-locator";

/**
 * Actions for the Inventory page.
 */
export class InventoryPageAction {
    private actions: WebActionUtil;
    private locators: InventoryPageLocator;
    private commonPageLocators: CommonPageLocator;

    /**
     * Constructor for InventoryPageAction
     * @param page The Playwright Page object
     */
    constructor(page: Page) {
        this.actions = WebActionUtil.getInstance();
        this.locators = new InventoryPageLocator(page);
        this.commonPageLocators = new CommonPageLocator(page);
    }

    /**
     * Waits for the Inventory page to load by checking the URL and the presence of the "Add Item - Inventory" title.
     */
    public async waitForInventoryPageLoad(): Promise<void> {
        await this.actions.waitForPageLoad();
        await this.actions.waitForElementVisible(this.commonPageLocators.h1TextLocator('Add Item - Inventory'));
        await this.actions.expectUrlContains('items/inventory');
    }

    /**
     * Fills the item information section on the Inventory page with the provided values.
     * @param itemNameLabel
     * @param itemNameValue 
     * @param categoryLabel 
     * @param categoryValue 
     * @param manufacturerPartNumberLabel 
     * @param manufacturerPartNumberValue 
     */
    public async fillItemInformationSection(
        itemNameLabel: string,
        itemNameValue: string,
        categoryLabel: string,
        categoryValue: string,
        manufacturerPartNumberLabel: string,
        manufacturerPartNumberValue: string
    ): Promise<void> {
        await this.waitForInventoryPageLoad();
        await this.actions.typeText(this.locators.getItemInputLocator(itemNameLabel), itemNameValue);
        await this.actions.typeText(this.locators.getItemInputLocator(categoryLabel), categoryValue);
        await this.actions.click(this.locators.dropdownOptions.first());
        await this.actions.typeText(this.locators.getItemInputLocator(manufacturerPartNumberLabel), manufacturerPartNumberValue);
    }

    /**
     * Retrieves the value from the category input field on the Inventory page by using the provided category label to locate the input field and returning its value.
     * @param categoryLabel The label associated with the category input field for which to retrieve the value.
     * @returns A promise that resolves to the value of the category input field as a string.
     */
    public async getCategoryInputValue(categoryLabel: string): Promise<string> {
        return await this.actions.getInputValue(this.locators.getItemInputLocator(categoryLabel).first());
    }

    /**
     * Fills the inventory information section on the Inventory page with the provided values.
     * @param assetAccountLabel
     * @param assetAccountValue 
     * @param totalQuantityLabel 
     * @param totalQuantityValue
     */
    public async fillInventoryInformations(
        assetAccountLabel: string,
        assetAccountValue: string,
        totalQuantityLabel: string,
        totalQuantityValue: string
    ): Promise<void> {
        await this.actions.typeText(this.locators.getItemInputLocator(assetAccountLabel), assetAccountValue);
        await this.actions.click(this.locators.dropdownOptions.first());
        await this.actions.typeText(this.locators.getItemInputLocator(totalQuantityLabel), totalQuantityValue);
    }

    /**
     * Verifies that the quantity available on the Inventory page matches the expected value.
     * @param expectedQty The expected quantity available to verify against the actual value displayed on the page.
     */
    public async verifyQtyAvailable(expectedQty: string): Promise<void> {
        const qtyAvailableLocator = this.locators.qtyAvailable;
        await this.actions.waitForElementVisible(qtyAvailableLocator);
        const actualQty = await qtyAvailableLocator.textContent();
        await this.actions.expectToBe(actualQty?.trim(), expectedQty);
    }

    /**
     * Fills the purchasing information section on the Inventory page with the provided values.
     * @param costLabel
     * @param costValue 
     * @param cogsAccountLabel 
     * @param cogsAccountValue 
     * @param preferredVendorLabel 
     * @param preferredVendorValue 
     * @param costType 
     * @param weightedAverageCostLabel 
     * @param weightedAverageCostValue 
     * @param lastCostLabel 
     * @param lastCostValue 
     * @param priceType 
     * @param textAreaLabel 
     * @param formControlName 
     * @param textValue 
     */
    public async fillPurchasingInformations(
        costLabel: string,
        costValue: string,
        cogsAccountLabel: string,
        cogsAccountValue: string,
        preferredVendorLabel: string,
        preferredVendorValue: string,
        costType: string,
        weightedAverageCostLabel: string,
        weightedAverageCostValue: string,
        lastCostLabel: string,
        lastCostValue: string,
        priceType: string,
        textAreaLabel: string,
        formControlName: string,
        textValue: string
    ): Promise<void> {
        await this.actions.typeText(this.locators.getItemInputLocator(costLabel).first(), costValue);
        await this.actions.typeText(this.locators.getItemInputLocator(cogsAccountLabel), cogsAccountValue);
        await this.actions.click(this.locators.dropdownOptions.first());
        await this.actions.typeText(this.locators.getItemInputLocator(preferredVendorLabel), preferredVendorValue);
        await this.actions.click(this.locators.dropdownOptions.first());
        await this.actions.selectOption(this.locators.costTypeSelect, costType);
        await this.actions.typeText(this.locators.getItemInputLocator(weightedAverageCostLabel), weightedAverageCostValue);
        await this.actions.typeText(this.locators.getItemInputLocator(lastCostLabel), lastCostValue);
        await this.actions.click(this.commonPageLocators.spanNormalizeTextLocator(priceType));
        await this.actions.typeText(this.locators.textAreaLocator(textAreaLabel, formControlName), textValue);
    }

    /**
     * Fills the sales information section on the Inventory page with the provided values.
     * @param priceRateLabel 
     * @param priceRateValue
     * @param incomeAccountLabel 
     * @param incomeAccountValue 
     * @param taxStatus 
     * @param salesInformationTextAreaLabel 
     * @param salesInformationFormControlName 
     * @param salesInformationTextValue 
     */
    public async fillSalesInformations(
        priceRateLabel: string,
        priceRateValue: string,
        incomeAccountLabel: string,
        incomeAccountValue: string,
        taxStatus: string,
        salesInformationTextAreaLabel: string,
        salesInformationFormControlName: string,
        salesInformationTextValue: string
    ): Promise<void> {
        await this.actions.typeText(this.locators.getItemInputLocator(priceRateLabel), priceRateValue);
        await this.actions.typeText(this.locators.getItemInputLocator(incomeAccountLabel), incomeAccountValue);
        await this.actions.click(this.locators.dropdownOptions.first());
        await this.actions.click(this.locators.taxStatusInput);
        await this.actions.click(this.commonPageLocators.spanNormalizeTextLocator(taxStatus));
        await this.actions.typeText(this.locators.textAreaLocator(salesInformationTextAreaLabel, salesInformationFormControlName), salesInformationTextValue);
    }

    /**
     * Fills the links section on the Inventory page with the provided values and clicks the "Add Link" button.
     * @param uRLLabel 
     * @param uRLValue 
     * @param descriptionLabel 
     * @param descriptionValue 
     * @param addLinkButtonLabel 
     */
    public async fillLinksSection(
        uRLLabel: string,
        uRLValue: string,
        descriptionLabel: string,
        descriptionValue: string,
        addLinkButtonLabel: string
    ): Promise<void> {
        await this.actions.typeText(this.locators.getItemInputLocator(uRLLabel), uRLValue);
        await this.actions.typeText(this.locators.getItemInputLocator(descriptionLabel), descriptionValue);
        await this.actions.click(this.commonPageLocators.buttonLocator(addLinkButtonLabel));
    }

    /**
     * Verifies that a link with the specified description title has been added in the links section on the Inventory page by checking for the presence of the link title and comparing it with the expected description title.
     * @param descriptionTitle The expected description title of the link to verify in the links section.
     */
    public async verifyLinkAdded(descriptionTitle: string): Promise<void> {
        const descriptionLocator = this.commonPageLocators.linkTitleLocator(descriptionTitle);
        await this.actions.expectToBe(await this.actions.getText(descriptionLocator), descriptionTitle);
    }

    /**
     * Clicks the "Save" button on the Inventory page to save the item information and waits for the page to load after saving.
     */
    public async clickSaveButton(): Promise<void> {
        await this.actions.click(this.locators.saveButton);
        await this.actions.waitForPageLoad();
    }

    /**
     * Verifies that the item has been saved successfully by checking for the presence of a success toast message with the text "Saved successfully" after clicking the "Save" button on the Inventory page.
     */
    public async verifyItemSavedSuccessfully(): Promise<void> {
        await this.actions.waitForElementVisible(this.commonPageLocators.successToastMessage);
        await this.actions.expectElementVisible(this.commonPageLocators.successToastMessage);
        await this.actions.click(this.commonPageLocators.successToastCloseButton);
        await this.actions.waitForElementHidden(this.commonPageLocators.successToastMessage);
    }
}