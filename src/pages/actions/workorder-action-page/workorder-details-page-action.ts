import { Page } from "@playwright/test";
import { WebActionUtil } from "../../../utils/WebActionUtil";
import { WorkorderDetailsPageLocator } from "../../locators/workorder-page-locator/workorder-details-page-locator";

export class WorkorderDetailsAction {
    private actions: WebActionUtil;
    private locators: WorkorderDetailsPageLocator

    constructor(page: Page) {
        this.actions = WebActionUtil.getInstance();
        this.locators = new WorkorderDetailsPageLocator(page);
    }

    /**
     * Waits for the Work Order Details page to load by checking the visibility of the title and verifying the URL.
     */
    public  async waitForWorkOrderDetailsPageLoad(): Promise<void> {
        await this.actions.waitForElementVisible(this.locators.workOrderDetailsTitle);
        await this.actions.expectUrlContains("workorder/detail");
    }

    /**
     * Verifies that the status of the work order is "Open" by checking the visibility of the corresponding locator.
     */
    public async verifyWorkOrderStatusIsOpen(): Promise<void> {
        await this.actions.waitForElementVisible(this.locators.statusOpen);
    }

    /**
     * Verifies that the customer address header is displayed correctly by checking the visibility of the corresponding locator.
     * @param customerAddressHeader The expected text of the customer address header to verify against the locator.
     */
    public async verifyCustomerAddressHeader(customerAddressHeader: string): Promise<void> {
        await this.actions.expectElementVisible(this.locators.customerAddressHeader(customerAddressHeader));
    }

    /**
     * Verifies that the updated site notes are displayed correctly on the customer details page after editing the site notes.
     * @param expectedSiteNote The expected value of the site note to be verified against the actual displayed site note on the customer details page.
     */
    public async verifyUpdatedSiteNotesOnCustomerDetailsPage(expectedSiteNote: string): Promise<void> {
        await this.waitForWorkOrderDetailsPageLoad();
        await this.actions.expectElementVisible(this.locators.siteNotes(expectedSiteNote));
    }

    /**
     * Verifies that the "Agreement" field on the Work Order page shows "None" when there is no service agreement available for the customer.
     * It checks for the presence of the "None" text in the Agreement field, indicating that there are no service agreements associated with the customer for this work order.
     */
    public async verifyServiceAgreementNone(): Promise<void> {
        await this.actions.waitForPageLoad();
        await this.actions.waitForElementVisible(this.locators.agreementNone);
        await this.actions.expectElementVisible(this.locators.agreementNone);
    }
}