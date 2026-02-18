import { Page } from "@playwright/test";
import { WorkorderPageLocator } from "../locators/workorder-page-locator";
import { WebActionUtil } from "../../utils/WebActionUtil";
import { CommonPageAction } from "./common-page-action";
import { WorkOrderSettingsLocator } from "../locators/master-settings-locator/workorder-settings-locator";

export class WorkorderPageAction {

    private actions: WebActionUtil;
    private locators: WorkorderPageLocator;
    private commonPageAction: CommonPageAction;
    private wkoSettingsLocator: WorkOrderSettingsLocator;

    constructor(page: Page) {
        this.actions = WebActionUtil.getInstance();
        this.locators = new WorkorderPageLocator(page);
        this.commonPageAction = new CommonPageAction(page);
        this.wkoSettingsLocator = new WorkOrderSettingsLocator(page);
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
        await this.actions.expectInputValueEquals(this.locators.workOrderInput("Mobile"), expectedMobile);
        const expectedPhone = await this.actions.formatPhoneMask(phone);
        await this.actions.expectInputValueEquals(this.locators.workOrderInput("Phone"), expectedPhone);
        await this.actions.expectInputValueEquals(this.locators.workOrderInput("Email"), email);
    }

    /**
     * Fills the Problem Code field on the Work Order page with the provided value.
     * @param problemCode The value to be entered in the Problem Code field.
     */
    public async fillProblemCode(problemCode: string): Promise<void> {
        await this.actions.typeText(this.locators.workOrderInput("Problem Code"), problemCode);
        await this.commonPageAction.clickSpanByText(problemCode);
    }

    /**
     * Verifies that the Problem Code field is auto-filled with the expected values for Class, Estimated Duration, and Priority on the Work Order page.
     * @param classInput The expected value for the Class field.
     * @param estimatedDuration The expected value for the Estimated Duration field.
     * @param priority  The expected value for the Priority field.
     * @param problemReported The expected value for the Problem Reported field.
     */
    public async verifyAutoFillProblemCodeFields(
        classInput: string,
        estimatedDuration: string,
        priority: string,
        problemReported: string
    ): Promise<void> {
        await this.waitForWorkOrderPageLoad();
        await this.actions.expectTextEquals(this.wkoSettingsLocator.classDropdownSelected, classInput);
        await this.actions.expectInputValueEquals(this.locators.workOrderInput("Estimated Time"), estimatedDuration);
        await this.actions.expectInputValueEquals(this.locators.workOrderInput("Priority"), priority.trim());
        await this.actions.expectInputValueEquals(this.locators.problemReported, problemReported);
    }

    /**
     * Verifies that the Lead Source field on the Work Order page is auto-filled with the expected value.
     * @param expectedLeadSource The expected value for the Lead Source field to be verified against the actual value on the Work Order page.
     */
    public async verifyLeadSourceAutoFilled(expectedLeadSource: string): Promise<void> {
        await this.waitForWorkOrderPageLoad();
        await this.actions.expectInputValueEquals(this.locators.workOrderInput("Lead Source"), expectedLeadSource);
    }

    /**
     * Verifies that the Markup field on the Work Order page is auto-filled with the expected value.
     * @param markup The expected value for the Markup field to be verified against the actual value on the Work Order page.
     */
    public async verifyAutoFillMarkup(markup: string): Promise<void> {
        await this.waitForWorkOrderPageLoad();
        await this.actions.expectInputValueEquals(this.locators.workOrderInput("Markup"), markup);
    }

    /**
     * Verifies that the Labor Rate Type field on the Work Order page is auto-filled with the expected value.
     * @param laborRateType The expected value for the Labor Rate Type field to be verified against the actual value on the Work Order page.
     */
    public async verifyAutoFillLaborRateType(laborRateType: string): Promise<void> {
        await this.waitForWorkOrderPageLoad();
        await this.actions.expectInputValueEquals(this.locators.workOrderInput("Labor Rate Type"), laborRateType);
    }
}
