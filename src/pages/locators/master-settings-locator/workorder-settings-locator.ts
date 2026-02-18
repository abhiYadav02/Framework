import { Locator, Page } from "@playwright/test";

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
        this.activeEditButton = page.locator('//span[text()="Active"]/following::span[@class="icon icon-pencil"]');
        this.problemCodeNameInput = page.locator('//input[@placeholder="Enter Problem Code Name"]');
        this.skillsDropdownSelected = page.locator('[formcontrolname="skills_id"] option:checked');
        this.dispatchPriorityDropdownSelected = page.locator('[formcontrolname="dispatch_priority_id"] option:checked');
        this.durationInput = page.locator('//input[@placeholder="HH:MM"]');
        this.classDropdownSelected = page.locator('[formcontrolname="class_master_id"] option:checked');
        this.descriptionInput = page.locator('//textarea[@formcontrolname="description"]');
    }
}