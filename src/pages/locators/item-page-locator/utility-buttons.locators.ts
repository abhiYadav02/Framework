import { Locator, Page } from "@playwright/test";
import { locatorUtils } from "../../../utils/LocatorUtils";

/**
 * Locators for utility buttons on the item list page.
 */
export class UtilityButtonsLocators {
    public readonly eyeButton: Locator;
    public readonly editButton: Locator;
    public readonly itemNameHeader: Locator;
    public readonly itemNameCell: (index1: number, index2: number) => Locator;
    public readonly newCostInput: Locator;
    public readonly tableRows: Locator;
    public readonly checkboxColumn: Locator;
    public readonly itemNameColumn: Locator;
    public readonly lastCostColumn: Locator;
    public readonly costColumn: Locator;

    /**
     * Initializes locators for utility buttons on the item list page.
     * @param page The Playwright Page object.
     */
    constructor(page: Page) {
        this.eyeButton = locatorUtils.getLocator(page, '//tr[@class="ng-star-inserted"]/descendant::span[@class="icon icon-eye"]');
        this.editButton = locatorUtils.getLocator(page, '//input[@value="Edit" and @type="button"]');
        this.itemNameHeader = locatorUtils.getLocator(page, '//h1[@class="inline-block v-align-middle"]');
        this.itemNameCell = (index1: number, index2: number) => locatorUtils.getLocator(page, `tbody tr:nth-child(${index1}) td:nth-child(${index2})`);
        this.newCostInput = locatorUtils.getLocator(page, '//input[@formcontrolname="new_cost"]');
        this.tableRows = locatorUtils.getLocator(page, 'tbody tr');
        this.checkboxColumn = locatorUtils.getLocator(page, 'tbody tr td:nth-child(1)');
        this.itemNameColumn = locatorUtils.getLocator(page, 'tbody tr td:nth-child(2)');
        this.lastCostColumn = locatorUtils.getLocator(page, 'tbody tr td:nth-child(4)');
        this.costColumn = locatorUtils.getLocator(page, 'tbody tr td:nth-child(5)');
    }
}
