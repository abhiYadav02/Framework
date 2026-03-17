import { Page } from "@playwright/test";
import { AddAgreementPageLocator } from "../../locators/agreement-page-locator/add-agreement-page-locator";
import { WebActionUtil } from "../../../utils/WebActionUtil";
import { CommonPageAction } from "../common-page-action";

export class AddAgreementPageAction {
    private action: WebActionUtil;
    private locators: AddAgreementPageLocator;
    private commonPageAction: CommonPageAction;

    constructor(page: Page) {
        this.action = WebActionUtil.getInstance();
        this.locators = new AddAgreementPageLocator(page);
        this.commonPageAction = new CommonPageAction(page);
    }

    /**
     * Waits for the Add Agreement page title to be visible on the page and verifies that the URL contains 'agreement/add'.
     */
    public async waitForAddAgreementTitle(): Promise<void> {
        await this.action.waitForElementVisible(this.locators.addAgreementTitle);
        await this.action.expectUrlContains('agreement/add');
    }

    /**
     * Fills in the agreement plan details on the Add Agreement page, including the agreement name, original start date, and contract start date.
     * @param agreementName The name of the agreement to be added.
     * @param originalStartDate The original start date of the agreement.
     * @param contractStartDate The contract start date of the agreement.
     * @param customerPO The customer purchase order number.
     */
    public async fillAgreementPlanDetails(agreementName: string, originalStartDate: string, contractStartDate: string, customerPO: string): Promise<void> {
        await this.waitForAddAgreementTitle();
        await this.action.clearAndTypeText(this.locators.addAgreementInput('Agreement Plan'), agreementName);
        await this.commonPageAction.clickSpanByText(agreementName);
        await this.action.clearAndTypeText(this.locators.dateInput('Original Start Date'), originalStartDate);
        await this.action.clearAndTypeText(this.locators.dateInput('Contract Start Date'), contractStartDate);
        await this.action.clearAndTypeText(this.locators.addAgreementInput('Customer PO'), customerPO);
    }

    /**
     * Clicks the Save button on the Add Agreement page to save the new agreement.
     */
    public async clickSaveButton(): Promise<void> {
        await this.action.click(this.locators.saveButton);
        await this.action.waitForPageLoad();
    }

    /**
     * Retrieves the agreement number from the Add Agreement page after filling in the agreement details.
     * @returns The agreement number retrieved from the Add Agreement page.
     */
    public async getAgreementNumber(): Promise<string> {
        return await this.action.getInputValue(this.locators.addAgreementInput('Agreement Number'));
    }
}