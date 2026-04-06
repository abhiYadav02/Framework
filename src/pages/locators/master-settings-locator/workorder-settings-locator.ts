import { Locator, Page } from "@playwright/test";
import { locatorUtils } from "../../../utils/LocatorUtils";

/**
 * Locators for the Work Order Settings page.
 */
export class WorkOrderSettingsLocator {
    public readonly activeEditButton: Locator;
    public readonly problemCodeNameInput: Locator;
    public readonly durationInput: Locator;
    public readonly classDropdownSelected: Locator;
    public readonly skillsDropdownSelected: Locator;
    public readonly dispatchPriorityDropdownSelected: Locator;
    public readonly descriptionInput: Locator;

    /**
     * Initializes locators for the Work Order Settings page.
     * @param page The Playwright Page object.
     */
    constructor(page: Page) {
        this.activeEditButton = locatorUtils.getLocator(page, '//span[text()="Active"]/following::span[@class="icon icon-pencil"]');
        this.problemCodeNameInput = locatorUtils.getLocator(page, '//input[@placeholder="Enter Problem Code Name"]');
        this.skillsDropdownSelected = locatorUtils.getLocator(page, '[formcontrolname="skills_id"] option:checked');
        this.dispatchPriorityDropdownSelected = locatorUtils.getLocator(page, '[formcontrolname="dispatch_priority_id"] option:checked');
        this.durationInput = locatorUtils.getLocator(page, '//input[@placeholder="HH:MM"]');
        this.classDropdownSelected = locatorUtils.getLocator(page, '[formcontrolname="class_master_id"] option:checked');
        this.descriptionInput = locatorUtils.getLocator(page, '//textarea[@formcontrolname="description"]');
    }
}