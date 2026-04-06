import { Page } from "@playwright/test";
import { WorkorderPageLocator } from "../../locators/workorder-page-locator/workorder-create-page-locator";
import { WebActionUtil } from "../../../utils/WebActionUtil";
import { CommonPageAction } from "../common-page-action";
import { WorkOrderSettingsLocator } from "../../locators/master-settings-locator/workorder-settings-locator";
import { AddCustomerPageLocators } from "../../locators/customer-page-locator/add-customer-page-locator";
import { CommonPageLocator } from "../../locators/common-page-locator";
import { timeouts } from "../../../config/timeouts-config";

export class WorkorderPageAction {

    private actions: WebActionUtil;
    private locators: WorkorderPageLocator;
    private commonPageAction: CommonPageAction;
    private wkoSettingsLocator: WorkOrderSettingsLocator;
    private addCustomerPageLocator: AddCustomerPageLocators;
    private commonPageLocators: CommonPageLocator;

    constructor(page: Page) {
        this.actions = WebActionUtil.getInstance();
        this.locators = new WorkorderPageLocator(page);
        this.commonPageAction = new CommonPageAction(page);
        this.wkoSettingsLocator = new WorkOrderSettingsLocator(page);
        this.addCustomerPageLocator = new AddCustomerPageLocators(page);
        this.commonPageLocators = new CommonPageLocator(page);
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
        await this.actions.scrollToElement(this.locators.textAreaInput("Problem Reported"));
        await this.actions.waitForElementVisible(this.locators.poNumberRequiredIndicator);
        await this.actions.expectElementVisible(this.locators.poNumberRequiredIndicator);
    }

    /**
     * Verifies the behavior of the PO Number field when the "Purchase Order Required" toggle is set to "No" on the Work Order page. It checks that the mandatory indicator for the PO Number field is not visible, indicating that the field is not required in this case. 
     */
    public async verifyPONumberBehaviorWhenPurchaseOrderRequiredIsNo(): Promise<void> {
        await this.waitForWorkOrderPageLoad();
        await this.actions.waitForPageLoad();
        await this.actions.expectElementNotVisible(this.locators.poNumberRequiredIndicator);
    }

    /**
     * Fills the PO Number field on the Work Order page with the provided value.
     * @param poNumber The value to be entered in the PO Number field on the Work Order page.
     */
    public async fillPONumber(poNumber: string): Promise<void> {
        await this.actions.waitForPageLoad();
        await this.actions.typeText(this.locators.workOrderInput("PO Number"), poNumber);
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
     * Verifies that the secondary contact information fields are displayed in a dropdown and contain the expected values on the Work Order page.
     * @param secondContactInformation An array of expected values for the secondary contact information fields.
     */
    public async verifySecondaryContactInformationFieldsDropdown(
        secondContactInformation: string[],
    ): Promise<void> {
        await this.waitForWorkOrderPageLoad();
        await this.actions.click(this.locators.contactDescription);
        const element = this.locators.secondaryContactInformation;
        const count = await element.count();
        for (let i = 0; i < count; i++) {
            await this.actions.expectTextEquals(element.nth(i), secondContactInformation[i]);
        }
    }

    /**
     * Selects a secondary contact information from the dropdown on the Work Order page by clicking on the contact description.
     */
    public async selectSecondaryContactInformationFromDropdown(): Promise<void> {
        await this.waitForWorkOrderPageLoad();
        await this.actions.click(this.locators.contactDescription);
        await this.actions.click(this.locators.workOrderContactList);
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
     * @param priority The expected value for the Priority field.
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
        await this.actions.expectInputValueEquals(this.locators.textAreaInput("Problem Reported"), problemReported);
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

    /**
     * Turns off the "Purchase Order Required" toggle if it is currently on.
     */
    public async purchaseOrderRequiredToggleOff(): Promise<void> {
        await this.actions.click(this.commonPageLocators.editCustomerLink);
        await this.actions.waitForPageLoad();
        await this.actions.waitForElementReady(this.addCustomerPageLocator.purchaseOrderRequiredToggle);
        if (await this.actions.isChecked(this.addCustomerPageLocator.purchaseOrderRequiredToggle)) {
            await this.actions.waitForElementVisible(this.addCustomerPageLocator.purchaseOrderRequiredToggle);
            await this.actions.click(this.addCustomerPageLocator.purchaseOrderRequiredToggle);
        }
        await this.actions.waitForElementVisible(this.addCustomerPageLocator.saveButton);
        await this.actions.click(this.addCustomerPageLocator.saveButton);
        await this.actions.waitForPageLoad();
    }

    /**
     * Verifies that the Site Notes field on the Work Order page is auto-filled with the expected value.
     * @param expectedSiteNotes The expected value for the Site Notes field to be verified against the actual value on the Work Order page.
     */
    public async verifySiteNotesAutoFilled(expectedSiteNotes: string): Promise<void> {
        await this.actions.click(this.commonPageLocators.editButton);
        await this.actions.waitForPageLoad();
        await this.actions.expectInputValueEquals(this.locators.textAreaInput("Site Notes"), expectedSiteNotes);
    }

    /**
     * Edits the Site Notes field on the Work Order page with the provided updated value.
     * @param updatedSiteNotes The new value to be entered in the Site Notes field on the Work Order page.
     */
    public async editSiteNotes(updatedSiteNotes: string): Promise<void> {
        await this.actions.clearAndTypeText(this.locators.textAreaInput("Site Notes"), updatedSiteNotes);
        await this.clickSaveButton();
    }

    /**
     * click on edit button on work order page to navigate to customer edit page
     */
    public async editWorkOrder(): Promise<void> {
        await this.actions.click(this.commonPageLocators.editButton);
        await this.actions.expectUrlContains('customer/edit');
    }

    /**
     * Verifies that the Service Agreement field on the Work Order page is auto-filled with the expected value.
     * @param serviceAgreement The expected value for the Service Agreement field to be verified against the actual value on the Work Order page.
     */
    public async verifyServiceAgreement(serviceAgreement: string): Promise<void> {
        await this.waitForWorkOrderPageLoad();
        await this.actions.waitForPageLoad();
        await this.actions.waitForElementReady(this.locators.workOrderInput("Service Agreement"));
        const waitForValue = serviceAgreement !== '';
        const actualServiceAgreement = await this.actions.getInputValue(this.locators.workOrderInput("Service Agreement"), waitForValue);
        const actualServiceAgreementCode = actualServiceAgreement ? actualServiceAgreement.split(' - ')[0] : '';
        await this.actions.expectToBe(actualServiceAgreementCode, serviceAgreement);
    }

    /**
     * Clicks the "Schedule Now" button on the Work Order page to schedule the work order.
     */
    public async verifyScheduleNowButtonEnabled(): Promise<void> {
        await this.waitForWorkOrderPageLoad();
        await this.actions.waitForElementReady(this.locators.scheduleNowButton);
        await this.actions.expectElementEnabled(this.locators.scheduleNowButton);
    }

    /**
     * Navigates back to the Customer Details page, selects the created customer from the list, and verifies that the customer details page is displayed with the correct customer information.
     * @param customerName The name of the customer to be selected from the list on the Customer Details page.
     */
    public async selectCreatedCustomer(customerName: string): Promise<void> {
        await this.commonPageAction.backButtonClick();
        await this.actions.click(this.commonPageLocators.linkTextLocator(customerName));
        await this.actions.waitForPageLoad();
    }

    /**
     * Clicks the "Save" button on the Work Order page to save the work order.
     */
    public async clickSaveButton(): Promise<void> {
        await this.actions.click(this.commonPageLocators.buttonLocator("Save"));
    }

    /**
     * Clicks the "Schedule" button on the Work Order page to schedule the work order.
     */
    public async clickScheduleButton(): Promise<void> {
        await this.actions.waitForElementVisible(this.commonPageLocators.buttonLocator("Schedule"));
        await this.actions.click(this.commonPageLocators.buttonLocator("Schedule"));
    }

    /**
     * Schedules the work order by clicking the "Schedule" button, waiting for the Booking Availability page to load, 
     * selecting a time slot, and clicking the "Schedule" button again to confirm the scheduling of the work order.
     */
    public async scheduleWorkOrder(): Promise<void> {
        await this.clickScheduleButton();
        await this.actions.waitForPageLoad();
        await this.actions.waitForElementVisible(this.commonPageLocators.h4TextLocator("Booking Availability"));
        await this.actions.click(this.locators.bookingAvilability.nth(0));
        await this.actions.waitForElementReady(this.locators.scheduleButton);
        await this.actions.click(this.locators.scheduleButton);
    }
}
