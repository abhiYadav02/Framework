import { Locator, Page } from "@playwright/test";
import { locatorUtils } from "../../utils/LocatorUtils";

/**
 * Locators for the Settings page.
 */
export class SettingsPageLocators {
    public readonly masterMenu: (masterMenu: string) => Locator;
    public readonly sidebarMenu: (sidebarMenu: string) => Locator;
    public readonly customerTypesHeading: Locator;
    public readonly eyeIcon: Locator;
    public readonly customerTypeInput: Locator;
    public readonly markupSelect: Locator;
    public readonly laborRateTypeAutocomplete: Locator;
    public readonly activeCheckbox: Locator;
    public readonly onoffswitchLabel: Locator;
    public readonly leadSourceInput: Locator;
    public readonly pencilIcon: Locator;

    /**
     * Initializes locators for the Settings page.
     * @param page The Playwright Page object.
     */
    constructor(page: Page) {
        this.sidebarMenu = (sidebarMenu: string) => locatorUtils.getLocator(page, `//div[@class="sidebar-wrapper"]/descendant::a[text()="${sidebarMenu}"]`);
        this.masterMenu = (masterMenu: string) => locatorUtils.getLocator(page, `//div[@class="master-menu"]/descendant::a[text()="${masterMenu}"]`);
        this.customerTypesHeading = locatorUtils.getLocator(page, '//h1[contains(text(),"Customer Types")]');
        this.eyeIcon = locatorUtils.getLocator(page, '//span[@class="icon icon-eye"]');
        this.customerTypeInput = locatorUtils.getLocator(page, '//label[contains(text(),"Customer Type")]/following::input[@placeholder="Enter Customer Type"]');
        this.markupSelect = locatorUtils.getLocator(page, '//label[contains(text(),"Markup")]/following::select[@formcontrolname="markup_id"]');
        this.laborRateTypeAutocomplete = locatorUtils.getLocator(page, '//input[@placeholder="Search and select"]');
        this.activeCheckbox = locatorUtils.getLocator(page, '//input[@formcontrolname="active" and @type="checkbox"]');
        this.onoffswitchLabel = locatorUtils.getLocator(page, '//input[@type="checkbox"]/following::label[@class="onoffswitch-label"]');
        this.leadSourceInput = locatorUtils.getLocator(page, '//label[contains(text(),"Lead Source")]/following::input[@placeholder="Search and select"]');
        this.pencilIcon = locatorUtils.getLocator(page, '//span[@class="icon icon-pencil"]');
        }
}
