import { Page } from "@playwright/test";
import { WebActionUtil } from "../../../utils/WebActionUtil";
import { CustomerDetailsPageLocators } from "../../locators/customer-page-locator/customer-details-page-locator";

export class CustomerDetailsPageAction {
    private actions: WebActionUtil;
    private locators: CustomerDetailsPageLocators;

    constructor(page: Page) {
        this.actions = WebActionUtil.getInstance();
        this.locators = new CustomerDetailsPageLocators(page);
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
}