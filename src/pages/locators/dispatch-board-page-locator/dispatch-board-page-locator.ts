import { Locator, Page } from "@playwright/test";
import { locatorUtils } from "../../../utils/LocatorUtils";

/**
 * Locators for the Dispatch Board page.
 */
export class DispatchBoardPageLocator {
    public readonly workOrderName: (workOrderName: string) => Locator;
    public readonly futureNonWorkingEvent: Locator;
    public readonly changeStatusPendingIcon: (companyName: string) => Locator;
    public readonly completedStatusIcon: Locator;
    public readonly calendarIcon: Locator;


    /**
     * Initializes locators for the Dispatch Board page.
     * @param page The Playwright Page object.
     */
    constructor(page: Page) {
        this.workOrderName = (workOrderName: string) => locatorUtils.getLocator(page, `//div[@class="cs-name" and normalize-space()="${workOrderName}"]`);
        this.futureNonWorkingEvent = locatorUtils.getLocator(page, '//div[contains(@class,"fc-event-future emp-non-working")]');
        this.changeStatusPendingIcon = (companyName: string) => locatorUtils.getLocator(page, `//div[@title="${companyName}"]/parent::*/descendant::span[@class='change-status icon icon-pending']`);
        this.completedStatusIcon = locatorUtils.getLocator(page, '//div[@class="change-stat-icon Completed"]');
        this.calendarIcon = locatorUtils.getLocator(page, '//span[@class="icon icon-calendar"]');
    }
}