import { Page } from "@playwright/test";
import { WebActionUtil } from "../../../utils/WebActionUtil";
import { ServicePageLocator } from "../../locators/item-page-locator/service-page-locator";
import { CommonPageLocator } from "../../locators/common-page-locator";

/**
 * Page action class for Service Page, containing methods to interact with the Service Page elements and perform actions related to service items.
 */
export class ServicePageAction {
    private actions: WebActionUtil;
    private locators: ServicePageLocator;
    private commonPageLocators: CommonPageLocator;

    /**
     * Constructor for ServicePageAction
     * @param page  The Playwright Page object
     */
    constructor(page: Page) {
        this.actions = WebActionUtil.getInstance();
        this.locators = new ServicePageLocator(page);
        this.commonPageLocators = new CommonPageLocator(page);
    }

    /**
     * Waits for the Service page to load by checking the URL and the presence of the "Add Item - Service" title.
     */
    public async waitForServicePageLoad(): Promise<void> {
        await this.actions.waitForPageLoad();
        await this.actions.waitForElementVisible(this.commonPageLocators.h1TextLocator('Add Item - service'));
        await this.actions.expectUrlContains('items/service');
    }

    /**
     * Fills the service item information section on the Service page with the provided values.
     * @param itemNameLabel 
     * @param itemNameValue 
     * @param categoryLabel 
     * @param categoryValue 
     * @param manufacturerPartNumberLabel 
     * @param manufacturerPartNumberValue 
     */
    public async fillServiceItemInformationSection(
        itemNameLabel: string,
        itemNameValue: string,
        categoryLabel: string,
        categoryValue: string
    ): Promise<void> {
        await this.waitForServicePageLoad();
        await this.actions.typeText(this.locators.serviceItemInputLocator(itemNameLabel), itemNameValue);
        await this.actions.typeText(this.locators.serviceItemInputLocator(categoryLabel), categoryValue);
        await this.actions.click(this.locators.dropdownOptions.first());
    }

    /**
     * Fills the service item information section on the Service page with the provided values.
     * @param serviceChargeLabel 
     * @param serviceChargeValue 
     * @param incomeAccountLabel 
     * @param incomeAccountValue 
     * @param costType 
     * @param textAreaLabel 
     * @param formControlName 
     * @param textValue 
     */
    public async fillServiceInformationSection(
        serviceChargeLabel: string,
        serviceChargeValue: string,
        incomeAccountLabel: string,
        incomeAccountValue: string,
        costType: string,
        textAreaLabel: string,
        formControlName: string,
        textValue: string
    ): Promise<void> {
        await this.waitForServicePageLoad();
        await this.actions.typeText(this.locators.serviceItemInputLocator(serviceChargeLabel), serviceChargeValue);
        await this.actions.typeText(this.locators.serviceItemInputLocator(incomeAccountLabel), incomeAccountValue);
        await this.actions.click(this.locators.dropdownOptions.first());
        await this.actions.selectOption(this.locators.costTypeSelect, costType);
        await this.actions.click(this.locators.taxStatusInput);
        await this.actions.typeText(this.locators.textAreaLocator(textAreaLabel, formControlName), textValue);
    }
}
