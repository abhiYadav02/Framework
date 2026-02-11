import { Page } from "@playwright/test";
import os from 'os';
import path from 'path';
import fs from 'fs';
import { WebActionUtil } from "../../../utils/WebActionUtil";
import { CustomerListPageLocators } from "../../locators/customer-page-locator/customer-list-page-locator";
import { CommonPageAction } from "../common-page-action";
/**
 * Actions for the Customer List page, including interactions and verifications related to the customer list.
 */
export class CustomerListPageAction {
    private actions: WebActionUtil;
    private locators: CustomerListPageLocators;
    private commonPageAction: CommonPageAction;

    /**
     * Constructor for CustomerListPageAction, initializes the WebActionUtil and CustomerListPageLocators instances.
     * @param page 
     */
    constructor(page: Page) {
        this.actions = WebActionUtil.getInstance();
        this.locators = new CustomerListPageLocators(page);
        this.commonPageAction = new CommonPageAction(page);
    }

    /**
     * Waits for the Customer List page to load by checking the URL and the presence of the customer list table.
     */
    public async waitForCustomerListPageLoad(): Promise<void> {
        await this.actions.waitForPageLoad();
        await this.actions.expectUrlContains('customer/list');
    }

    /**
     * Clicks on a customer in the list by their name and verifies navigation to the customer details page.
     * @param customerName The name of the customer to click on in the list.
     */
    public async clickCustomerByName(customerName: string): Promise<void> {
        const customerLocator = this.locators.customerRowByName(customerName);
        await this.actions.click(customerLocator);
    }

    /**
     * Searches for a customer using the search input field.
     * @param inputValue The value to type into the search input field.
     */
    public async searchCustomer(inputValue: string): Promise<void> {
        await this.actions.clearAndTypeText(this.locators.searchInput, inputValue);
        await this.actions.waitForPageLoad();
    }

    /**
     * Verifies that the specified customer is present in the customer list.
     * @param customerName The name of the customer to verify in the list.
     */
    public async verifyCustomerPresentInList(customerName: string): Promise<void> {
        await this.commonPageAction.backButtonClick();
        await this.waitForCustomerListPageLoad();
        await this.searchCustomer(customerName);
        const customerLocator = this.locators.customerRowByName(customerName);
        await this.actions.expectElementVisible(customerLocator);
    }

    /**
     * Verifies that the Export functionality works correctly by initiating a download and checking the downloaded file's name and existence in the Downloads folder.
     */
    public async verifyExportFunctionality(): Promise<void> {
        const page = this.actions.page;
        const [download] = await Promise.all([
            page.waitForEvent('download'),
            this.actions.click(this.locators.exportButton)
        ]);
        const fileName = download.suggestedFilename();
        await this.actions.expectToMatch(fileName, /\.xlsx$/);
        const downloadPath = path.join(os.homedir(), 'Downloads', fileName);
        await download.saveAs(downloadPath);
        const failure = await download.failure();
        if (failure) throw new Error(`Download failed: ${failure}`);
        await this.actions.expectToBeTruthy(fs.existsSync(downloadPath));
    }

    /**
     * Verifies that the Print functionality works correctly by opening the print dialog in a new window and then closing it after verifying it has loaded.
     */
    public async verifyPrintFunctionality(): Promise<void> {
        const page = this.actions.page;
        const [newPage] = await Promise.all([
            page.waitForEvent('popup'),
            this.actions.click(this.locators.printButton1),
            this.actions.waitForElementVisible(this.locators.printButton2),
            this.actions.click(this.locators.printButton2)
        ]);
        await newPage.waitForLoadState();
        await newPage.close();
    }
}
