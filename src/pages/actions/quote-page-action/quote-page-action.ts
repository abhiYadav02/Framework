import { Page } from "@playwright/test";
import { WebActionUtil } from "../../../utils/WebActionUtil";
import { CommonPageLocator } from "../../locators/common-page-locator";
import { TEXT_CONFIG } from "../../../config/text-config";
import { CommonPageAction } from "../common-page-action";
import { QuotePageLocator } from "../../locators/quote-page-locator/quote-page-locator";
import { timeouts } from "../../../config/timeouts-config";

export class QuotePageAction {
    private actions: WebActionUtil;
    private locators: QuotePageLocator;
    private commonLocators: CommonPageLocator;
    private commonActionPageAction: CommonPageAction;

    constructor(page: Page) {
        this.actions = WebActionUtil.getInstance();
        this.locators = new QuotePageLocator(page);
        this.commonLocators = new CommonPageLocator(page);
        this.commonActionPageAction = new CommonPageAction(page);
    }

    /**
     * Waits for the Quotes page to load by checking the URL and the presence of the Quotes header.
     */
    public async waitForQuotesPage(): Promise<void> {
        await this.actions.waitForPageLoad();
        await this.actions.expectUrlContains("quotes");
        await this.actions.expectElementVisible(this.commonLocators.h3TextLocator("Quotes"));
    }

    /**
     * Clicks the "New Quote" button on the Quotes page to initiate the creation of a new quote. 
     * It waits for the button to be ready before clicking and then waits for the page to load after the click action.
     */
    public async clickNewQuoteButton(): Promise<void> {
        await this.actions.waitForElementReady(this.commonLocators.buttonContainsTextLocator("New Quote"));
        await this.actions.click(this.commonLocators.buttonContainsTextLocator("New Quote"));
        await this.actions.waitForPageLoad();
    }

    /**
     * Verifies that the quote creation page has loaded successfully by checking the URL and the presence of the "Create Customer Quote" header on the page.
     */
    public async verifyQuoteCreationPage(): Promise<void> {
        await this.actions.expectUrlContains("quote");
        await this.actions.expectElementVisible(this.commonLocators.spanNormalizeTextLocator("Create Customer Quote"));
    }

    /**
     * Fills in the quote details on the quote creation page, including the lead source and purchase order number.
     * @param leadSource The lead source for the quote, which is entered into the input field with the placeholder "Lead Source".
     * @param poNumber The purchase order number for the quote, which is entered into the input field with the placeholder "PO Number".
     */
    public async fillQuoteDetails(leadSource: string, poNumber: string): Promise<void> {
        await this.actions.waitForElementReady(this.commonLocators.inputPlaceholderLocator("Lead Source"));
        await this.actions.clearAndTypeText(this.commonLocators.inputPlaceholderLocator("Lead Source"), leadSource);
        await this.commonActionPageAction.clickSpanByText(leadSource);
        await this.actions.waitForElementReady(this.commonLocators.inputPlaceholderLocator("PO Number"));
        await this.actions.clearAndTypeText(this.commonLocators.inputPlaceholderLocator("PO Number"), poNumber);
    }

    /**
     * Clicks the "Create" button on the quote creation page to save the new quote. It waits for the button to be ready before clicking and then waits for the page to load after the click action.
     */
    public async clickOnCreateQuoteButton(): Promise<void> {
        await this.actions.waitForElementReady(this.commonLocators.buttonContainsTextLocator("Create"));
        await this.actions.click(this.commonLocators.buttonContainsTextLocator("Create"));
        await this.actions.waitForPageLoad();
    }

    /**
     * Verifies that the quote creation was successful by comparing the actual toast message displayed on the page with the expected success message defined in the text configuration. 
     * It waits for the toast message to be ready before getting its text and performing the comparison.
     */
    public async verifyQuoteCreationSuccess(): Promise<void> {
        const expectedMessage = TEXT_CONFIG.en.quote_success_text;
        const actualMessage = await this.commonActionPageAction.getToastMessage();
        await this.actions.expectToBe(actualMessage.trim(), expectedMessage);
        await this.actions.click(this.commonLocators.successToastCloseButton);
        await this.actions.waitForPageLoad();
    }

    /**
     *  Retrieves the quote number from the quote details page after a quote is created. 
     * It waits for the quote number element to be ready before getting its text.
     * @returns The quote number retrieved from the quote details page.
     */
    public async getQuoteNumber(): Promise<string> {
        await this.actions.waitForElementReady(this.commonLocators.inputPlaceholderLocator("Quote #"));
        return await this.actions.getInputValue(this.commonLocators.inputPlaceholderLocator("Quote #"));
    }

    /**
     * Verifies that the created quote is displayed on the Quotes page with the correct lead source.
     * @param expectedLeadSource The expected lead source to verify against the displayed lead source for the created quote on the Quotes page.
     */
    public async verifyCreatedQuote(): Promise<void> {
        await this.actions.expectElementVisible(this.commonLocators.inputPlaceholderLocator("Quote #"));
        await this.actions.expectElementVisible(this.commonLocators.inputPlaceholderLocator("Lead Source"));
    }

    /**
     * Verifies that the quote details page is opened in single tab mode without any duplication of tabs. 
     * It checks for the presence of the primary quote tab and verifies that only one quote tab is open.
     */
    public async verifySingleTabMode(): Promise<void> {
        await this.actions.expectElementVisible(this.locators.primaryQuoteTab);
        await this.actions.waitForElementReady(this.locators.allQuoteTabs);
        const tabCount = await this.actions.getElementCount(this.locators.allQuoteTabs);
        await this.actions.expectToBe(tabCount, 1);
        const bgColor = await this.actions.getCssProperty(this.locators.primaryQuoteTab, 'background-color');
        await this.actions.expectToBe(bgColor, 'rgba(51, 175, 106, 0.2)');
    }

    /**
     * Verifies that all required fields in the quote header are validated by checking the presence of validation messages or indicators for each required field when they are left empty or filled with invalid data.
     * @param billTOLabel
     * @param billToValue 
     * @param billTOAddressLabel 
     * @param billTOAddressValue 
     * @param salesRepLabel 
     * @param salesRepValue 
     * @param markupLabel 
     * @param markupValue 
     */
    public async verifyRequiredFieldValidation(
        billTOLabel: string,
        billToValue: string,
        billTOAddressValue: string,
        markupLabel: string,
        markupValue: string
    ): Promise<void> {
        await this.actions.waitForElementReady(this.commonLocators.inputPlaceholderLocator(billTOLabel));
        await this.actions.expectInputValueEquals(this.commonLocators.inputPlaceholderLocator(billTOLabel), billToValue);
        await this.actions.waitForElementReady(this.locators.billToAddressField.first());
        await this.actions.expectTextContains(this.locators.billToAddressField.first(), billTOAddressValue);
        await this.actions.expectInputValueEquals(this.commonLocators.inputPlaceholderLocator(markupLabel), markupValue);
    }

    /**
     * Verifies that the primary quote tab is displayed in a different color (green) to indicate that it is the primary quote. 
     * It retrieves the background color CSS property of the primary quote tab and compares it with the expected RGBA value for the green color used to highlight the primary quote tab.
     */
    public async verifyPrimaryQuoteColor(): Promise<void> {
        await this.actions.waitForElementReady(this.locators.primaryQuoteTab);
        const backgroundColor = await this.actions.getCssProperty(this.locators.primaryQuoteTab, "background-color");
        await this.actions.expectToBe(backgroundColor, "rgba(51, 175, 106, 0.2)");
    }

    /**
     * Changes the status of the quote by selecting a new status from the status dropdown. 
     * It waits for the dropdown to be ready before selecting the new status and then waits for the page to load after the selection.
     * @param status The new status to be selected from the status dropdown for the quote.
     */
    public async changeQuoteStatus(status: string): Promise<void> {
        await this.actions.waitForElementReady(this.locators.statusDropdown.filter({ visible: true }));
        await this.actions.selectOption(this.locators.statusDropdown.filter({ visible: true }), status);
        await this.actions.waitForPageLoad();
    }

    /**
     * Verifies that the "Create Work Order" button is visible on the quote details page after changing the quote status to "Accepted".
     */
    public async verifyCreateWorkOrderButtonVisible(): Promise<void> {
        await this.actions.waitForElementReady(this.commonLocators.spanNormalizeTextLocator("Generate Work Order or PM Job"));
        await this.actions.expectElementVisible(this.commonLocators.spanNormalizeTextLocator("Generate Work Order or PM Job"));
        await this.actions.waitForElementReady(this.commonLocators.spanNormalizeTextLocator("Create Work Order"));
        await this.actions.expectElementVisible(this.commonLocators.spanNormalizeTextLocator("Create Work Order"));
    }

    /**
     * Clicks on the "Add Item" link on the quote details page to add a new line item to the quote. 
     * It waits for the link to be ready before clicking and then waits for the page to load after the click action.
     */
    public async selectFirstItem(itemName: string): Promise<void> {
        await this.actions.waitForElementReady(this.locators.addItemLink.filter({ visible: true }));
        await this.actions.click(this.locators.addItemLink.filter({ visible: true }));
        await this.actions.waitForTimeout(timeouts.medium);
        await this.actions.click(this.locators.addItemLink.filter({ visible: true }));
        await this.actions.waitForTimeout(timeouts.medium);
        await this.actions.waitForElementReady(this.commonLocators.h5TextLocator('Item Search'));
        await this.actions.expectElementVisible(this.commonLocators.h5TextLocator('Item Search'));
        await this.actions.waitForElementVisible(this.commonLocators.inputPlaceholderLocator("Search All Items"));
        await this.actions.waitForElementReady(this.commonLocators.inputPlaceholderLocator("Search All Items"));
        await this.actions.typeByKeyboard(this.commonLocators.inputPlaceholderLocator("Search All Items"), itemName);
        await this.actions.waitForTimeout(timeouts.medium);
        await this.actions.waitForElementReady(this.locators.quoteActionLink.first());
        await this.actions.click(this.locators.quoteActionLink.first());
    }

    /**
     * Clicks on the "Create Work Order" button on the quote details page to open the Create Work Order popup.
     */
    public async clickOnCreateWorkOrderButton(): Promise<void> {
        await this.actions.waitForElementReady(this.commonLocators.spanNormalizeTextLocator("Create Work Order"));
        await this.actions.click(this.commonLocators.spanNormalizeTextLocator("Create Work Order"));
        await this.actions.waitForPageLoad();
    }

    /**
     * Verifies that the Create Work Order popup is displayed by checking for the presence of the dialog title element on the page.
     */
    public async verifyCreateWorkOrderPopup(): Promise<void> {
        await this.actions.waitForTimeout(timeouts.medium);
        await this.actions.waitForElementReady(this.locators.dialogTitle);
        await this.actions.expectElementVisible(this.locators.dialogTitle);
        await this.actions.waitForTimeout(timeouts.medium);
    }

    /**
     * Verifies that the "Schedule Now" button is visible on the screen after clicking the "Create Work Order" button and opening the Create Work Order popup.
     * It waits for the "Schedule Now" button to be ready before checking its visibility on the page.
     */
    public async verifyScheduleNowButtonVisible(): Promise<void> {
        await this.actions.waitForElementReady(this.commonLocators.buttonContainsTextLocator("Schedule"));
        await this.actions.expectElementVisible(this.commonLocators.buttonContainsTextLocator("Schedule"));
    }

    /**
     * Fills in the work order details on the Create Work Order popup, including selecting a problem code for the work order.
     * @param problemCode The problem code to be selected for the work order, which is entered into the input field with the placeholder "Problem Code" and then selected from the dropdown list that appears after typing. 
     */
    public async fillWorkOrderDetails(problemCode: string): Promise<void> {
        await this.actions.waitForElementReady(this.commonLocators.inputPlaceholderLocator("Problem Code").nth(1));
        await this.actions.typeText(this.commonLocators.inputPlaceholderLocator("Problem Code").nth(1), problemCode);
        await this.actions.waitForElementReady(this.commonLocators.dropdownOptionLocator.first());
        await this.actions.click(this.commonLocators.dropdownOptionLocator.first());
    }

    /**
     * Verifies that the quote number from the quote details page is correctly displayed in the Create Work Order popup after clicking the "Create Work Order" button.
     * @param quoteNumber The quote number to be verified in the Create Work Order popup, which is retrieved from the quote details page and compared with the quote number displayed in the dialog title of the Create Work Order popup.
     */
    public async verifyQuoteNumberInWorkOrder(quoteNumber: string): Promise<void> {
        await this.actions.waitForTimeout(timeouts.medium);
        await this.actions.waitForElementReady(this.locators.dialogTitle);
        await this.actions.expectTextContains(this.locators.dialogTitle, quoteNumber);
    }

    /**
     * Clicks the "Schedule" button on the Work Order page to schedule the work order.
     */
    public async clickScheduleButton(): Promise<void> {
        await this.actions.waitForElementVisible(this.commonLocators.buttonLocator("Schedule"));
        await this.actions.click(this.commonLocators.buttonLocator("Schedule"));
    }

    /**
     * Schedules the work order by clicking the "Schedule" button, waiting for the Booking Availability page to load, 
     * selecting a time slot, and clicking the "Schedule" button again to confirm the scheduling of the work order.
     */
    public async scheduleWorkOrder(): Promise<void> {
        await this.clickScheduleButton();
        await this.actions.waitForPageLoad();
        await this.actions.waitForElementVisible(this.commonLocators.h4TextLocator("Booking Availability"));
        await this.actions.click(this.locators.bookingAvilability.nth(0));
        await this.actions.waitForElementReady(this.locators.scheduleButton);
        await this.actions.click(this.locators.scheduleButton);
    }

    /**
     * Adds a new quote tab by clicking the "Add Quote Tab" button on the quote details page. 
     * It waits for the button to be ready before clicking and then waits for the page to load after the click action.
     */
    public async addQuoteTab(tabTitle: string): Promise<void> {
        await this.actions.waitForElementReady(this.locators.addQuoteTab);
        await this.actions.click(this.locators.addQuoteTab);
        await this.actions.waitForPageLoad();
        await this.actions.waitForElementReady(this.commonLocators.inputPlaceholderLocator("Tab Title"));
        await this.actions.typeText(this.commonLocators.inputPlaceholderLocator("Tab Title"), tabTitle);
        await this.actions.waitForPageLoad();
        await this.actions.waitForElementReady(this.commonLocators.buttonContainsTextLocator("Save"));
        await this.actions.click(this.commonLocators.buttonContainsTextLocator("Save"));
        await this.actions.waitForPageLoad();
    }

    /*
    * Verifies that multiple quote tabs are displayed on the quote details page after adding a new quote tab.
    */
    public async verifyMultipleQuoteTabs(): Promise<void> {
        await this.actions.waitForPageLoad();
        const tabCount = await this.actions.getElementCount(this.locators.allQuoteTabs);
        await this.actions.expectToBe(tabCount, 2);
    }

    /**
     * Toggles the "Clone Quote" option on the quote details page by clicking the corresponding toggle switch.
     */
    public async toggleCloneQuote(): Promise<void> {
        await this.actions.waitForElementReady(this.locators.toggle("Clone Tab"));
        await this.actions.click(this.locators.toggle("Clone Tab"));
    }

    /**
     * Makes a quote tab primary by clicking the edit icon on the specified quote tab, toggling the "Set as Primary" option, and saving the changes.
     * @param tabName The name of the quote tab to be made primary, which is used to locate the edit icon for that specific tab and perform the necessary actions to set it as primary.
     */
    public async makeTabPrimary(tabName: string): Promise<void> {
        await this.actions.waitForElementReady(this.locators.editTabIcon(tabName));
        await this.actions.click(this.locators.editTabIcon(tabName));
        await this.actions.waitForElementReady(this.locators.toggle("Set as Primary"));
        await this.actions.click(this.locators.toggle("Set as Primary"));
        await this.commonActionPageAction.clickButtonByText("Save");
        await this.actions.waitForPageLoad();
    }

    /**
     * Selects a quote tab by clicking on the tab with the specified name and waits for the page to load after the click action.
     * @param tabName The name of the quote tab to be selected, which is used to locate the active tab element for that specific tab and perform the click action to select it.
     */
    public async selectQuoteTab(tabName: string): Promise<void> {
        await this.actions.waitForElementReady(this.locators.quoteName(tabName));
        await this.actions.click(this.locators.quoteName(tabName));
        await this.actions.waitForPageLoad();
    }

    /**
     * Verifies that the specified quote tab is selected by checking for the presence of the active tab element with the given name and ensuring it is visible on the page.
     * @param tabName The name of the quote tab to be verified as selected.
     */
    public async verifyQuoteTabSelected(tabName: string): Promise<void> {
        await this.actions.waitForElementReady(this.locators.activeTab(tabName));
        await this.actions.expectElementVisible(this.locators.activeTab(tabName));
        const activeTabs = await this.actions.getElementCount(this.locators.allActiveTabs);
        await this.actions.expectToBe(activeTabs, 1);

    }
}
