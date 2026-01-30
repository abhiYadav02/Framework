"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.WebActionUtil = void 0;
const test_1 = require("@playwright/test");
const looger_config_1 = __importDefault(require("../config/looger-config"));
const timeouts_config_1 = require("../config/timeouts-config");
class WebActionUtil {
    constructor(page) {
        this.page = page;
    }
    /**
     * Returns the singleton instance of WebActionUtil.
     * @param page The Playwright Page object.
     * @returns The singleton instance of WebActionUtil.
     */
    static getInstance(page) {
        if (!WebActionUtil.instance) {
            WebActionUtil.instance = new WebActionUtil(page);
        }
        return WebActionUtil.instance;
    }
    //================== Navigation Methods ==================//
    /**
     * Navigates to the specified URL.
     * @param url The URL to navigate to.
     */
    async goto(url) {
        try {
            looger_config_1.default.info(`Navigating to URL: ${url}`);
            await this.waitForPageLoad();
            await this.page.goto(url);
            looger_config_1.default.info(`Successfully navigated to URL: ${url}`);
        }
        catch (error) {
            looger_config_1.default.error(`Failed to navigate to URL: ${url}. Error: ${error}`);
            throw error;
        }
    }
    /**
     * Refreshes the current page.
     */
    async refreshPage() {
        try {
            looger_config_1.default.info(`Refreshing the page`);
            await this.page.reload();
            await this.waitForPageLoad();
            looger_config_1.default.info(`Successfully refreshed the page`);
        }
        catch (error) {
            looger_config_1.default.error(`Failed to refresh the page. Error: ${error}`);
            throw error;
        }
    }
    /**
     * Gets the current page URL.
     * @returns The current page URL.
     */
    async getUrl() {
        try {
            looger_config_1.default.info(`Getting the current page URL`);
            const currentUrl = this.page.url();
            looger_config_1.default.info(`Current page URL: ${currentUrl}`);
            return currentUrl;
        }
        catch (error) {
            looger_config_1.default.error(`Failed to get the current page URL. Error: ${error}`);
            throw error;
        }
    }
    //================== Wait Methods ==================//
    /**
     * Waits for the given locator to be visible on the page.
     * @param locator The locator of the element to wait for.
     */
    async waitForElementVisible(locator) {
        {
            try {
                looger_config_1.default.info(`Waiting for element to be visible: ${locator}`);
                await locator.waitFor({ state: 'visible', timeout: timeouts_config_1.timeouts.medium });
                looger_config_1.default.info(`Element is now visible: ${locator}`);
            }
            catch (error) {
                looger_config_1.default.error(`Element did not become visible: ${locator}. Error: ${error}`);
                throw error;
            }
        }
    }
    /**
     * Waits for the given locator to be hidden on the page.
     * @param locator The locator of the element to wait for.
     */
    async waitForElementHidden(locator) {
        {
            try {
                looger_config_1.default.info(`Waiting for element to be hidden: ${locator}`);
                await locator.waitFor({ state: 'hidden', timeout: timeouts_config_1.timeouts.medium });
                looger_config_1.default.info(`Element is now hidden: ${locator}`);
            }
            catch (error) {
                looger_config_1.default.error(`Element did not become hidden: ${locator}. Error: ${error}`);
                throw error;
            }
        }
    }
    /**
     * Waits for a specified timeout duration.
     * @param timeout The duration to wait in milliseconds.
     * @returns A promise that resolves after the timeout.
     */
    async waitForTimeout(timeout) {
        looger_config_1.default.info(`Waiting for timeout: ${timeout} ms`);
        return new Promise((resolve) => setTimeout(resolve, timeout));
    }
    /**
     * Waits for the page to load completely by checking the network idle state.
     */
    async waitForPageLoad() {
        try {
            looger_config_1.default.info(`Waiting for page to load completely`);
            await this.page.waitForLoadState('networkidle', { timeout: timeouts_config_1.timeouts.huge });
            looger_config_1.default.info(`Page has loaded completely`);
        }
        catch (error) {
            looger_config_1.default.error(`Page did not load completely. Error: ${error}`);
            throw error;
        }
    }
    /**
     * Waits for navigation to complete.
     */
    async waitForNavigation() {
        try {
            looger_config_1.default.info(`Waiting for navigation to complete`);
            await this.page.waitForURL(() => true, { timeout: timeouts_config_1.timeouts.huge, waitUntil: 'load' });
            looger_config_1.default.info(`Navigation has completed`);
        }
        catch (error) {
            looger_config_1.default.error(`Navigation did not complete. Error: ${error}`);
            throw error;
        }
    }
    /**
     * Waits for the given selector to be present in the DOM.
     * @param selector The selector to wait for.
     */
    async waitForSelector(selector) {
        try {
            looger_config_1.default.info(`Waiting for selector: ${selector}`);
            await this.page.waitForSelector(selector, { timeout: timeouts_config_1.timeouts.medium });
            looger_config_1.default.info(`Selector is now available: ${selector}`);
        }
        catch (error) {
            looger_config_1.default.error(`Selector did not become available: ${selector}. Error: ${error}`);
            throw error;
        }
    }
    //================== Action Methods ==================//
    /**
     * Clicks on the given locator after ensuring it is visible.
     * @param locator The locator of the element to click.
     */
    async click(locator) {
        try {
            looger_config_1.default.info(`Attempting to click element: ${locator}`);
            await this.waitForElementVisible(locator);
            await locator.click();
            looger_config_1.default.info(`Successfully clicked element: ${locator}`);
        }
        catch (error) {
            looger_config_1.default.error(`Failed to click element: ${locator}. Error: ${error}`);
            throw error;
        }
    }
    /**
     * Double-clicks on the given locator after ensuring it is visible.
     * @param locator The locator of the element to double-click.
     */
    async doubleClick(locator) {
        try {
            looger_config_1.default.info(`Attempting to double-click element: ${locator}`);
            await this.waitForElementVisible(locator);
            await locator.dblclick();
            looger_config_1.default.info(`Successfully double-clicked element: ${locator}`);
        }
        catch (error) {
            looger_config_1.default.error(`Failed to double-click element: ${locator}. Error: ${error}`);
            throw error;
        }
    }
    /**
     * Types text into the given locator after ensuring it is visible.
     * @param locator The locator of the element to type into.
     * @param value The text to type.
     */
    async typeText(locator, value) {
        try {
            looger_config_1.default.info(`Attempting to type "${value}" into element: ${locator}`);
            await this.waitForElementVisible(locator);
            await locator.fill(value);
            looger_config_1.default.info(`Successfully typed into element: ${locator}`);
        }
        catch (error) {
            looger_config_1.default.error(`Failed to type into element: ${locator}. Error: ${error}`);
            throw error;
        }
    }
    /**
     * Gets the text content of the given locator.
     * @param locator The locator of the element to get text from.
     * @returns The text content of the element.
     */
    async getText(locator) {
        try {
            looger_config_1.default.info(`Attempting to get text from element: ${locator}`);
            const text = await locator.textContent() || '';
            looger_config_1.default.info(`Successfully got text from element: ${locator}`);
            return text;
        }
        catch (error) {
            looger_config_1.default.error(`Failed to get text from element: ${locator}. Error: ${error}`);
            throw error;
        }
    }
    /**
     * Gets the value of a specified attribute from the given locator.
     * @param locator The locator of the element to get the attribute from.
     * @param attributeName The name of the attribute to retrieve.
     * @returns The value of the specified attribute.
     */
    async getAttribute(locator, attributeName) {
        try {
            looger_config_1.default.info(`Attempting to get attribute "${attributeName}" from element: ${locator}`);
            const attributeValue = await locator.getAttribute(attributeName);
            looger_config_1.default.info(`Successfully got attribute "${attributeName}" from element: ${locator}`);
            return attributeValue;
        }
        catch (error) {
            looger_config_1.default.error(`Failed to get attribute "${attributeName}" from element: ${locator}. Error: ${error}`);
            throw error;
        }
    }
    /**
     * Scrolls to the given locator on the page.
     * @param locator The locator of the element to scroll to.
     */
    async scrollToElement(locator) {
        try {
            looger_config_1.default.info(`Scrolling to element: ${locator}`);
            await locator.scrollIntoViewIfNeeded();
            looger_config_1.default.info(`Successfully scrolled to element: ${locator}`);
        }
        catch (error) {
            looger_config_1.default.error(`Failed to scroll to element: ${locator}. Error: ${error}`);
            throw error;
        }
    }
    /**
     * Hovers over the given locator on the page.
     * @param locator The locator of the element to hover over.
     */
    async hoverOverElement(locator) {
        try {
            looger_config_1.default.info(`Hovering over element: ${locator}`);
            await this.waitForElementVisible(locator);
            await locator.hover();
            looger_config_1.default.info(`Successfully hovered over element: ${locator}`);
        }
        catch (error) {
            looger_config_1.default.error(`Failed to hover over element: ${locator}. Error: ${error}`);
            throw error;
        }
    }
    /**
     * Clears any existing text and types new text into the given locator.
     * @param locator The locator of the element to clear and type into.
     * @param value The text to type after clearing.
     */
    async clearAndTypeText(locator, value) {
        try {
            looger_config_1.default.info(`Clearing text from element: ${locator}`);
            await this.waitForElementVisible(locator);
            await locator.fill('');
            looger_config_1.default.info(`Typing "${value}" into element: ${locator}`);
            await locator.pressSequentially(value);
            looger_config_1.default.info(`Successfully cleared text from element: ${locator}`);
        }
        catch (error) {
            looger_config_1.default.error(`Failed to clear text from element: ${locator}. Error: ${error}`);
            throw error;
        }
    }
    /**
     * Presses a specified key on the given locator.
     * @param locator The locator of the element to press the key on.
     * @param key The key to press (e.g., 'Enter', 'Tab').
     */
    async pressKey(locator, key) {
        try {
            looger_config_1.default.info(`Pressing key "${key}" on element: ${locator}`);
            await this.waitForElementVisible(locator);
            await locator.press(key);
            looger_config_1.default.info(`Successfully pressed key "${key}" on element: ${locator}`);
        }
        catch (error) {
            looger_config_1.default.error(`Failed to press key "${key}" on element: ${locator}. Error: ${error}`);
            throw error;
        }
    }
    /**
    * Checks a checkbox or radio button.
    * @param locator The locator of the checkbox/radio element.
    */
    async check(locator) {
        try {
            looger_config_1.default.info(`Checking element: ${locator}`);
            await this.waitForElementVisible(locator);
            await locator.check();
            looger_config_1.default.info(`Successfully checked element: ${locator}`);
        }
        catch (error) {
            looger_config_1.default.error(`Failed to check element: ${locator}. Error: ${error}`);
            throw error;
        }
    }
    /**
     * Unchecks a checkbox.
     * @param locator The locator of the checkbox element.
     */
    async uncheck(locator) {
        try {
            looger_config_1.default.info(`Unchecking element: ${locator}`);
            await this.waitForElementVisible(locator);
            await locator.uncheck();
            looger_config_1.default.info(`Successfully unchecked element: ${locator}`);
        }
        catch (error) {
            looger_config_1.default.error(`Failed to uncheck element: ${locator}. Error: ${error}`);
            throw error;
        }
    }
    /**
     * Checks if an element is visible.
     * @param locator The locator of the element to check.
     * @returns True if the element is visible, false otherwise.
     */
    async isVisible(locator) {
        try {
            looger_config_1.default.info(`Checking if element is visible: ${locator}`);
            const isVisible = await locator.isVisible();
            looger_config_1.default.info(`Element visibility status: ${isVisible} for ${locator}`);
            return isVisible;
        }
        catch (error) {
            looger_config_1.default.error(`Failed to check visibility for element: ${locator}. Error: ${error}`);
            throw error;
        }
    }
    /**
     * Checks if an element is enabled.
     * @param locator The locator of the element to check.
     * @returns True if the element is enabled, false otherwise.
     */
    async isEnabled(locator) {
        try {
            looger_config_1.default.info(`Checking if element is enabled: ${locator}`);
            const isEnabled = await locator.isEnabled();
            looger_config_1.default.info(`Element enabled status: ${isEnabled} for ${locator}`);
            return isEnabled;
        }
        catch (error) {
            looger_config_1.default.error(`Failed to check enabled status for element: ${locator}. Error: ${error}`);
            throw error;
        }
    }
    /**
     * Checks if a checkbox or radio button is checked.
     * @param locator The locator of the element to check.
     * @returns True if the element is checked, false otherwise.
     */
    async isChecked(locator) {
        try {
            looger_config_1.default.info(`Checking if element is checked: ${locator}`);
            const isChecked = await locator.isChecked();
            looger_config_1.default.info(`Element checked status: ${isChecked} for ${locator}`);
            return isChecked;
        }
        catch (error) {
            looger_config_1.default.error(`Failed to check checked status for element: ${locator}. Error: ${error}`);
            throw error;
        }
    }
    /**
     * Gets the count of elements matching the locator.
     * @param locator The locator of the elements to count.
     * @returns The count of matching elements.
     */
    async getElementCount(locator) {
        try {
            looger_config_1.default.info(`Getting count of elements: ${locator}`);
            const count = await locator.count();
            looger_config_1.default.info(`Element count: ${count} for ${locator}`);
            return count;
        }
        catch (error) {
            looger_config_1.default.error(`Failed to get element count: ${locator}. Error: ${error}`);
            throw error;
        }
    }
    /**
     * Uploads a file to a file input element.
     * @param locator The locator of the file input element.
     * @param filePath The path to the file to upload.
     */
    async uploadFile(locator, filePath) {
        try {
            looger_config_1.default.info(`Uploading file "${filePath}" to element: ${locator}`);
            await this.waitForElementVisible(locator);
            await locator.setInputFiles(filePath);
            looger_config_1.default.info(`Successfully uploaded file "${filePath}" to element: ${locator}`);
        }
        catch (error) {
            looger_config_1.default.error(`Failed to upload file "${filePath}" to element: ${locator}. Error: ${error}`);
            throw error;
        }
    }
    /**
     * Right-clicks on the given locator.
     * @param locator The locator of the element to right-click.
     */
    async rightClick(locator) {
        try {
            looger_config_1.default.info(`Right-clicking element: ${locator}`);
            await this.waitForElementVisible(locator);
            await locator.click({ button: 'right' });
            looger_config_1.default.info(`Successfully right-clicked element: ${locator}`);
        }
        catch (error) {
            looger_config_1.default.error(`Failed to right-click element: ${locator}. Error: ${error}`);
            throw error;
        }
    }
    /**
     * Performs a drag and drop operation.
     * @param sourceLocator The locator of the element to drag.
     * @param targetLocator The locator of the element to drop to.
     */
    async dragAndDrop(sourceLocator, targetLocator) {
        try {
            looger_config_1.default.info(`Dragging element ${sourceLocator} to ${targetLocator}`);
            await this.waitForElementVisible(sourceLocator);
            await this.waitForElementVisible(targetLocator);
            await sourceLocator.dragTo(targetLocator);
            looger_config_1.default.info(`Successfully dragged element ${sourceLocator} to ${targetLocator}`);
        }
        catch (error) {
            looger_config_1.default.error(`Failed to drag element ${sourceLocator} to ${targetLocator}. Error: ${error}`);
            throw error;
        }
    }
    /**
     * Switches to an iframe.
     * @param locator The locator of the iframe element.
     * @returns The frame locator.
     */
    async switchToFrame(locator) {
        try {
            looger_config_1.default.info(`Switching to iframe: ${locator}`);
            await this.waitForElementVisible(locator);
            const frame = await locator.contentFrame();
            looger_config_1.default.info(`Successfully switched to iframe: ${locator}`);
            return frame;
        }
        catch (error) {
            looger_config_1.default.error(`Failed to switch to iframe: ${locator}. Error: ${error}`);
            throw error;
        }
    }
    /**
     * Gets the input value of an element.
     * @param locator The locator of the input element.
     * @returns The input value.
     */
    async getInputValue(locator) {
        try {
            looger_config_1.default.info(`Getting input value from element: ${locator}`);
            await this.waitForElementVisible(locator);
            const value = await locator.inputValue();
            looger_config_1.default.info(`Successfully got input value from element: ${locator}`);
            return value;
        }
        catch (error) {
            looger_config_1.default.error(`Failed to get input value from element: ${locator}. Error: ${error}`);
            throw error;
        }
    }
    //================== Assertion Methods ==================//
    /**
     * Asserts that the given locator is visible on the page.
     * @param locator The locator of the element to assert visibility.
     */
    async expectElementVisible(locator) {
        try {
            looger_config_1.default.info(`Asserting element is visible: ${locator}`);
            await (0, test_1.expect)(locator).toBeVisible();
            looger_config_1.default.info(`Assertion passed: Element is visible: ${locator}`);
        }
        catch (error) {
            looger_config_1.default.error(`Assertion failed: Element is not visible: ${locator}. Error: ${error}`);
            throw error;
        }
    }
    /**
     * Asserts that the given locator is hidden on the page.
     * @param locator The locator of the element to assert hidden state.
     */
    async expectElementHidden(locator) {
        try {
            looger_config_1.default.info(`Asserting element is hidden: ${locator}`);
            await (0, test_1.expect)(locator).toBeHidden();
            looger_config_1.default.info(`Assertion passed: Element is hidden: ${locator}`);
        }
        catch (error) {
            looger_config_1.default.error(`Assertion failed: Element is not hidden: ${locator}. Error: ${error}`);
            throw error;
        }
    }
    /**
 * Asserts that the text of the given locator equals the expected text.
 * @param locator The locator of the element.
 * @param expectedText The expected text value.
 */
    async expectTextEquals(locator, expectedText) {
        try {
            looger_config_1.default.info(`Asserting element text equals expected value`);
            await this.waitForElementVisible(locator);
            await (0, test_1.expect)(locator).toHaveText(expectedText);
            looger_config_1.default.info(`Assertion passed: Element text matches "${expectedText}"`);
        }
        catch (error) {
            looger_config_1.default.error(`Text assertion failed. Expected: "${expectedText}". Error: ${error}`);
            throw error;
        }
    }
    /**
     * Asserts that the text of the given locator does not equal the unexpected text.
     * @param locator The locator of the element.
     * @param unexpectedText The unexpected text value.
     */
    async expectTextNotEquals(locator, unexpectedText) {
        try {
            looger_config_1.default.info(`Asserting element text does not equal unexpected value`);
            await this.waitForElementVisible(locator);
            await (0, test_1.expect)(locator).not.toHaveText(unexpectedText);
            looger_config_1.default.info(`Assertion passed: Element text does not match "${unexpectedText}"`);
        }
        catch (error) {
            looger_config_1.default.error(`Text inequality assertion failed. Unexpected: "${unexpectedText}". Error: ${error}`);
            throw error;
        }
    }
    /**
     * Asserts that the text of the given locator contains the expected substring.
     * @param locator The locator of the element.
     * @param expectedSubstring The expected substring.
     */
    async expectTextContains(locator, expectedSubstring) {
        try {
            looger_config_1.default.info(`Asserting element text contains expected substring`);
            await (0, test_1.expect)(locator).toBeVisible();
            await (0, test_1.expect)(locator).toContainText(expectedSubstring);
            looger_config_1.default.info(`Assertion passed: Element text contains "${expectedSubstring}"`);
        }
        catch (error) {
            looger_config_1.default.error(`Text containment assertion failed. Expected substring: "${expectedSubstring}". Error: ${error}`);
            throw error;
        }
    }
    /**
     * Asserts that the text of the given locator does not contain the unexpected substring.
     * @param locator The locator of the element.
     * @param unexpectedSubstring The unexpected substring.
     */
    async expectTextNotContains(locator, unexpectedSubstring) {
        try {
            looger_config_1.default.info(`Asserting element text does not contain unexpected substring`);
            await (0, test_1.expect)(locator).toBeVisible();
            await (0, test_1.expect)(locator).not.toContainText(unexpectedSubstring);
            looger_config_1.default.info(`Assertion passed: Element text does not contain "${unexpectedSubstring}"`);
        }
        catch (error) {
            looger_config_1.default.error(`Text non-containment assertion failed. Unexpected substring: "${unexpectedSubstring}". Error: ${error}`);
            throw error;
        }
    }
    /**
     * Asserts that the current URL equals the expected URL.
     * @param expectedUrl The expected URL.
     */
    async expectUrlEquals(expectedUrl) {
        try {
            looger_config_1.default.info(`Asserting current URL equals expected URL`);
            await this.waitForNavigation();
            await (0, test_1.expect)(this.page).toHaveURL(expectedUrl);
            looger_config_1.default.info(`Assertion passed: Current URL matches "${expectedUrl}"`);
        }
        catch (error) {
            looger_config_1.default.error(`URL equality assertion failed. Expected URL: "${expectedUrl}". Error: ${error}`);
            throw error;
        }
    }
    /**
     * Asserts that the current URL contains the expected substring.
     * @param expectedSubstring The expected substring.
     */
    async expectUrlContains(expectedSubstring) {
        try {
            looger_config_1.default.info(`Asserting current URL contains expected substring`);
            await this.waitForNavigation();
            await (0, test_1.expect)(this.page).toHaveURL(new RegExp(expectedSubstring));
            looger_config_1.default.info(`Assertion passed: Current URL contains "${expectedSubstring}"`);
        }
        catch (error) {
            looger_config_1.default.error(`URL containment assertion failed. Expected substring: "${expectedSubstring}". Error: ${error}`);
            throw error;
        }
    }
}
exports.WebActionUtil = WebActionUtil;
