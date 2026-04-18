import { Page } from "@playwright/test";
import { WebActionUtil } from "../../../utils/WebActionUtil";
import { CustomerDetailsPageLocators } from "../../locators/customer-page-locator/customer-details-page-locator";
import { CommonPageAction } from "../common-page-action";
import { timeouts } from "../../../config/timeouts-config";

export class CustomerDetailsPageAction {
    private actions: WebActionUtil;
    private locators: CustomerDetailsPageLocators;
    private commonPageAction: CommonPageAction;

    constructor(page: Page) {
        this.actions = WebActionUtil.getInstance();
        this.locators = new CustomerDetailsPageLocators(page);
        this.commonPageAction = new CommonPageAction(page);
    }

    /**
     * Waits for the customer details page to load by checking the URL
     */
    public async waitForCustomerDetailsPageLoad(): Promise<void> {
        await this.actions.waitForPageLoad();
        await this.actions.expectUrlContains("detail");
    }

    /**
     * Verifies that the customer details page has loaded successfully.
     * @param displayTitle The display title to verify on the customer details page.
     */
    public async verifyCustomerDetailsPageLoaded(displayTitle: string): Promise<void> {
        await this.actions.expectUrlContains("detail");
        await this.actions.waitForElementReady(this.locators.newWorkOrderButton);
        await this.actions.expectElementVisible(this.locators.newWorkOrderButton);
        await this.actions.waitForLocator(this.locators.displayNameTitle(displayTitle));
        await this.actions.expectElementVisible(this.locators.displayNameTitle(displayTitle));
    }

    /**
     * Verifies that the customer's address is displayed correctly on the customer details page.
     * @param expectedAddress The expected address to compare against the displayed address on the customer details page.
     */
    public async verifyCustomerAddressOnDetailsPage(expectedAddress: string): Promise<void> {
        const displayedAddress = await this.actions.getText(this.locators.addressSpan);
        await this.actions.expectToBe(displayedAddress.trim(), expectedAddress);
    }

    /**
     * Clicks the "New Work Order" button on the customer details page to initiate the creation of a new work order for the customer.
     */
    public async clickNewWorkOrderButton(): Promise<void> {
        await this.actions.waitForElementClickable(this.locators.newWorkOrderButton);
        await this.actions.click(this.locators.newWorkOrderButton);
        await this.actions.waitForPageLoad();
    }

    /**
     * Toggles the active status of the customer by clicking the active toggle switch on the customer details page.
     */
    public async toggleCustomerActiveStatus(): Promise<void> {
        await this.actions.waitForElementClickable(this.locators.activeToggleLabel);
        await this.actions.click(this.locators.activeToggleLabel);
    }

    /**
     * Verifies that the "New Work Order" button is not visible on the customer details page and that the inactive status is displayed for the customer when the customer is marked as inactive.
     * @param displayTitle The display title of the customer to verify the inactive status for. 
     */
    public async verifyWorkOrderButtonDisabled(displayTitle: string): Promise<void> {
        await this.actions.expectElementVisible(this.locators.inactiveStatusSpan(displayTitle));
        await this.actions.expectElementHidden(this.locators.newWorkOrderButton);
    }

    /**
     * Reverts the active status of the customer back to its original state by toggling the active status again on the customer details page.
     */
    public async revertCustomerActiveStatus(): Promise<void> {
        await this.commonPageAction.clickEditButton();
        await this.toggleCustomerActiveStatus();
    }

    /**
     * Verifies that the Google Map is displayed correctly on the customer details page by clicking the "View Details" button, switching to the Google Maps iframe, and checking for the presence of the map element within the iframe.
     */
    public async verifyMapOnDetailsPage(): Promise<void> {
        await this.actions.click(this.locators.viewDetailsButton);
        await this.actions.waitForElementVisible(this.locators.customerDetailsTitle);
        await this.actions.click(this.locators.addressDiv);
        await this.actions.switchToFrame(this.locators.googleMapsIframe);
        await this.actions.waitForElementVisible(this.locators.googleMapsIframe);
        await this.actions.expectElementVisible(this.locators.googleMapsIframe);
        const src = await this.locators.googleMapsIframe.getAttribute('src');
        if (!src) throw new Error('Map iframe src not found');
        await this.actions.switchToDefaultContent();
        await this.commonPageAction.backButtonClick();
    }

    /**
     * Clicks on a specific tab on the customer details page based on the provided tab name.
     * @param tabName The name of the tab to click on (e.g., "Agreements", "Work Orders", etc.).
     *  This method will locate the tab based on its name and perform a click action to navigate to that tab's content on the customer details page.
     */
    public async clickOnTab(tabName: string): Promise<void> {
        await this.actions.waitForTimeout(timeouts.medium);
        await this.actions.waitForElementClickable(this.locators.tab(tabName));
        await this.actions.click(this.locators.tab(tabName));
    }

    /**
     * Clicks the "New Agreement" button on the customer details page to initiate the creation of a new agreement for the customer.
     */
    public async clickNewAgreementButton(): Promise<void> {
        await this.actions.waitForElementReady(this.locators.newAgreementButton);
        await this.actions.click(this.locators.newAgreementButton);
    }

    /**
     * Clicks on the created invoice link (identified by the "F-" prefix) in the agreements tab of the customer details page to view the details of the created invoice.
     */
    public async clickCreatedInvoice(): Promise<void> {
        await this.actions.click(this.locators.fActionLink);
    }
}
