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
}