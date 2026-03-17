import { Locator, Page } from "@playwright/test";
import { locatorUtils } from "../../../utils/LocatorUtils";

/**
 * Timesheet Page Locators
 */
export class TimesheetPageLocators {
    public readonly timesheetHeader: Locator;
    public readonly searchWorkerInput: Locator;
    public readonly workerOptions: Locator;
    public readonly technicianName: Locator;
    public readonly timesheetStartDate: Locator;
    public readonly timesheetEndDateRed: Locator;
    public readonly calendarInput: Locator;
    public readonly startTimePickerInput: Locator;
    public readonly endTimePickerInput: Locator;
    public readonly hourArrowUp: Locator;

    /**
     * Initializes locators for the Timesheet page.
     * @param page The Playwright Page object.
     */
    constructor(page: Page) {
        this.timesheetHeader = locatorUtils.getLocator(page, '//h3[text()="Timesheet"]');
        this.searchWorkerInput = locatorUtils.getLocator(page, '//input[contains(@class,"input p-inputtext p-component ng-star-inserted")]');
        this.workerOptions = locatorUtils.getLocator(page, '//ul[@role="listbox"]/descendant::li[@role="option"]');
        this.technicianName = locatorUtils.getLocator(page, '//div[contains(@class,"technician-name")]');
        this.timesheetStartDate = locatorUtils.getLocator(page, '//td[contains(@class,"timeSheet-stDate")]');
        this.timesheetEndDateRed = locatorUtils.getLocator(page, '//th[contains(text(),"End Date")]/following::td//span[contains(@class,"cls-red")]');
        this.calendarInput = locatorUtils.getLocator(page, '//span[contains(@class,"p-calendar")]/input');
        this.startTimePickerInput = locatorUtils.getLocator(page, '//div[@class="time-picker-ui"]/div/descendant::input[@time_24hr="false"]');
        this.endTimePickerInput = locatorUtils.getLocator(page, '//div[@class="time-picker-ui"]/input[@time_24hr="false"]');
        this.hourArrowUp = locatorUtils.getLocator(page, '//input[@class="numInput flatpickr-hour"]/parent::div/span[@class="arrowUp"]');
    }
}

