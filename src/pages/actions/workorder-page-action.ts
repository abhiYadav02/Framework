import { Page } from "@playwright/test";
import { WorkorderPageLocator } from "../locators/workorder-page-locator";
import { WebActionUtil } from "../../utils/WebActionUtil";
import { CommonPageAction } from "./common-page-action";

export class WorkorderPageAction {

    private actions: WebActionUtil;
    private locators: WorkorderPageLocator;
    private commonPageAction: CommonPageAction;

    constructor(page: Page) {
        this.actions = WebActionUtil.getInstance();
        this.locators = new WorkorderPageLocator(page);
        this.commonPageAction = new CommonPageAction(page);
    }

    /**
     * Waits for the Work Order page to load by checking the URL and the presence of the work order title element.
     */
    public async waitForWorkOrderPageLoad(): Promise<void> {
        await this.actions.waitForPageLoad();
        await this.actions.expectUrlContains('workorder/create');
    }

    /**
     * Verifies that the PO Number field is marked as mandatory on the Work Order page.
     */
    public async verifyMandatoryPONumber(): Promise<void> {
        await this.waitForWorkOrderPageLoad();
        await this.actions.expectElementVisible(this.locators.poNumberRequiredIndicator);
    }

    /**
     * Navigates back to the Customer Details page from the Work Order page.
     */
    public async goBackToCustomerDetailsPage(): Promise<void> {
        await this.commonPageAction.backButtonClick();
        await this.actions.waitForPageLoad();
        await this.commonPageAction.clickEditButton();
    }

    /**
     * Verifies that the contact information fields (Contact Description, Mobile, Phone, Email) are auto-filled with the expected values on the Work Order page.
     * @param contactDescription The expected value for the Contact Description field.
     * @param mobile The expected value for the Mobile field.
     * @param phone The expected value for the Phone field.
     * @param email The expected value for the Email field.
     */
    public async verifyAutoFillContactInformationFields(
        contactDescription: string,
        mobile: string,
        phone: string,
        email: string
    ): Promise<void> {
        await this.waitForWorkOrderPageLoad();
        const expectedMobile = await this.actions.formatPhoneMask(mobile);
        await this.actions.expectInputValueEquals(this.locators.contactDescription, contactDescription);
        await this.actions.expectInputValueEquals(this.locators.mobileInput, expectedMobile);
        const expectedPhone = await this.actions.formatPhoneMask(phone);
        await this.actions.expectInputValueEquals(this.locators.phoneInput, expectedPhone);
        await this.actions.expectInputValueEquals(this.locators.emailInput, email);
    }
}