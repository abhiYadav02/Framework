import { Page } from "@playwright/test";
import { WebActionUtil } from "../../../utils/WebActionUtil";
import { DispatchBoardPageLocator } from "../../locators/dispatch-board-page-locator/dispatch-board-page-locator";
import { CommonPageLocator } from "../../locators/common-page-locator";

export class DispatchBoardPageActions {
    private actions: WebActionUtil;
    private locators: DispatchBoardPageLocator;
    private commonPageLocators: CommonPageLocator;

    /**
     * Initializes the DispatchBoardPageActions with the provided Playwright Page object.
     * @param page The Playwright Page object to interact with the Dispatch Board page.
     */
    constructor(page: Page) {
        this.actions = WebActionUtil.getInstance();
        this.locators = new DispatchBoardPageLocator(page);
        this.commonPageLocators = new CommonPageLocator(page);
    }

    /**
     * Waits for the Dispatch Board page to load by verifying the header and URL.
     */
    public async waitForDispatchBoardPageToLoad(): Promise<void> {
        await this.actions.waitForElementVisible(this.commonPageLocators.h1TextLocator("Dispatch Board"));
        await this.actions.expectUrlContains("dispatch");
    }

    /**
     * Assigns a technician to a work order by dragging and dropping the work order onto a future non-working event on the Dispatch Board page.
     * @param workOrderName The work order name to be assigned to the technician.
     */
    public async assignedTechnician(workOrderName: string): Promise<void> {
        await this.waitForDispatchBoardPageToLoad();
        const futureNonWorkingEvents = await this.locators.futureNonWorkingEvent.elementHandles();
        const randomIndex = Math.floor(Math.random() * futureNonWorkingEvents.length);
        await this.actions.dragAndDrop(
            this.locators.workOrderName(workOrderName),
            this.locators.futureNonWorkingEvent.nth(randomIndex)
        );
    }

    /**
     * Changes the status of a work order to "Completed" by clicking the change status icon and selecting the completed status option on the Dispatch Board page.
     */
    public async changeWorkOrderStatusToCompleted(companyName: string): Promise<void> {
        await this.waitForDispatchBoardPageToLoad();
        await this.actions.waitForElementVisible(this.locators.changeStatusPendingIcon(companyName));
        await this.actions.click(this.locators.changeStatusPendingIcon(companyName));
        await this.actions.waitForElementVisible(this.locators.calendarIcon);
        await this.actions.waitForElementClickable(this.locators.completedStatusIcon);
        await this.actions.click(this.locators.completedStatusIcon);
    }
}