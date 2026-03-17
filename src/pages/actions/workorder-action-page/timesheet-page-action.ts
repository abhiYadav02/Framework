import { Page } from "@playwright/test";
import { TimesheetPageLocators } from "../../locators/workorder-page-locator/timesheet-page-locator";
import { WebActionUtil } from "../../../utils/WebActionUtil";
import { timeouts } from "../../../config/timeouts-config";
import { CommonPageLocator } from "../../locators/common-page-locator";

export class TimesheetPageActions {
    
    private actions: WebActionUtil;
    private locators: TimesheetPageLocators;
    private commonPageLocators: CommonPageLocator;

    /**
     * Initializes the TimesheetPageActions with the provided Playwright Page object.
     * @param page The Playwright Page object to interact with the Timesheet page.
     */
    constructor(page: Page) {
        this.actions = WebActionUtil.getInstance();
        this.locators = new TimesheetPageLocators(page);
        this.commonPageLocators = new CommonPageLocator(page);
    }

    /**
     * Waits for the Timesheet page to load by verifying the header and URL.
     */
    public async waitForTimesheetPageToLoad(): Promise<void> {
       await this.verifyTimesheetPageHeader();
       await this.actions.expectUrlContains("timesheet");
    }

    /**
     * Verifies that the Timesheet page header is visible.
     * @returns A promise that resolves to true if the header is visible, otherwise false.
     */
    public async verifyTimesheetPageHeader(): Promise<boolean> {
        await this.actions.waitForElementVisible(this.locators.timesheetHeader);
        return true;
    }

    /**
     * Selects a technician from the search input and options list.
     * @param technicianName The name of the technician to search for.
     * @param index The index of the technician in the options list to select.
     */
    public async selectTechnician(technicianName: string, index: number): Promise<void> {
        await this.actions.click(this.locators.searchWorkerInput);
        await this.actions.typeText(this.locators.searchWorkerInput, technicianName);
        await this.actions.waitForTimeout(timeouts.medium);
        const options = await this.locators.workerOptions.elementHandles();
        if (options.length > 0) {
            await options[index].click();
        }
    }

    /**
     * Verifies that the selected technician's name is visible on the page.
     * @returns A promise that resolves to true if the technician's name is visible, otherwise false.
     */
    public async verifyTechnicianAdded(): Promise<boolean> {
        await this.actions.waitForElementVisible(this.locators.technicianName);
        return true;
    }

    /**
     * Fills in the timesheet details including start date, end date, and time.
     * @param startDate The start date to enter in the timesheet.
     * @param endDate The end date to enter in the timesheet.
     * @param time  The time to enter in the timesheet.
     */
    public async fillTimesheetDetails(startDate: string, endDate: string): Promise<void> {
        await this.actions.click(this.locators.timesheetStartDate);
        await this.actions.click(this.locators.calendarInput);
        await this.actions.click(this.commonPageLocators.dayOfMonth(startDate));
        await this.actions.click(this.locators.timesheetEndDateRed);
        await this.actions.waitForElementVisible(this.locators.calendarInput);
        await this.actions.click(this.commonPageLocators.dayOfMonth(endDate));
        await this.actions.click(this.locators.calendarInput);
        await this.actions.click(this.locators.endTimePickerInput)
        await this.actions.click(this.locators.hourArrowUp.nth(1));
        await this.actions.pressKey(this.locators.endTimePickerInput, "Enter");
    }
}
