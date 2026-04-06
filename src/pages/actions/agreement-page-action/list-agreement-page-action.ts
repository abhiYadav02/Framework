import { Page } from "@playwright/test";
import { ListAgreementPageLocator } from "../../locators/agreement-page-locator/list-agreement-page-locator";
import { WebActionUtil } from "../../../utils/WebActionUtil";
import { CommonPageLocator } from "../../locators/common-page-locator";

export class ListAgreementPageAction {
    private action: WebActionUtil
    private locators: ListAgreementPageLocator;
    private commonPageLocator: CommonPageLocator;

    constructor(page: Page) {
        this.action = WebActionUtil.getInstance();
        this.locators = new ListAgreementPageLocator(page);
        this.commonPageLocator = new CommonPageLocator(page);
    }

    /**
     * Waits for the list agreement title to be visible on the page.
     */
    public async waitForListAgreementTitle(): Promise<void> {
        await this.action.waitForElementVisible(this.locators.listAgreementTitle);
        await this.action.expectUrlContains('agreement/list');
    }

    /**
     * Navigates to the List Agreement page by clicking on the Agreement link in the sidebar menu and waits for the list agreement title to be visible.
     */
    public async navigateToListAgreementPage(): Promise<void> {
        await this.action.waitForPageLoad();
        await this.action.click(this.commonPageLocator.sidebarMenu('Home'));
        await this.action.click(this.commonPageLocator.sidebarMenu('Agreement'));
        const agreementLinkVisible = await this.action.isVisible(this.locators.allAgreementsLink);
        if (agreementLinkVisible) {
            await this.action.click(this.locators.allAgreementsLink);
        }
        await this.waitForListAgreementTitle();
    }

    /**
     * Clicks on the agreement view icon at the specified index in the list of agreements.
     * @param index The index of the agreement view icon to click on (0-based index).
     */
    public async clickOnAgreementViewIcon(index: number): Promise<void> {
        await this.action.waitForElementVisible(this.locators.listAgreementViewIcon.nth(index));
        await this.action.click(this.locators.listAgreementViewIcon.nth(index));
        await this.action.waitForPageLoad();
    }

    /**
     * Retrieves the agreement details, including the agreement number and agreement plan, from the agreement tab content.
     * @returns An object containing the agreement number and agreement plan retrieved from the agreement tab content.
     */
    public async getAgreementDetails(): Promise<{
        agreementNumber: string;
        agreementPlan: string;
    }> {
        return {
            agreementNumber: await this.action.getInputValue(this.locators.agreementTabContent('Agreement Number')),
            agreementPlan: await this.action.getInputValue(this.locators.agreementTabContent('Agreement Plan'))
        };
    }
}