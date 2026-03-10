import { Page, Locator } from '@playwright/test';
import { locatorUtils } from '../../utils/LocatorUtils';


/**
 * Locators for the Login page.
 */
export class LoginPageLocators {
    public readonly username: Locator;
    public readonly password: Locator;
    public readonly loginBtn: Locator;
    public readonly errorMsg: Locator;
    public readonly rememberMe: Locator;
    public readonly forgotPasswordLink: Locator;
    public readonly termAndConditionLink: Locator;
    public readonly privacyPolicyLink: Locator;
    public readonly logout: Locator;
    public readonly chatWidgetMinimize: Locator;

    /**
     * Initializes locators for the Login page.
     * @param page  The Playwright Page object.
     */
    constructor(page: Page) {
        this.username = locatorUtils.getLocator(page, '#email');
        this.password = locatorUtils.getLocator(page, '#pwd');
        this.loginBtn = locatorUtils.getElementByRole(page, 'button', 'Login');
        this.errorMsg = locatorUtils.getLocator(page, '//div[text()="Error"]');
        this.rememberMe = locatorUtils.getLocator(page, 'input[type="checkbox"]');
        this.forgotPasswordLink = locatorUtils.getElementByTextContains(page, 'Forgot Password?');
        this.termAndConditionLink = locatorUtils.getElementByTextContains(page, 'Terms and Conditions');
        this.privacyPolicyLink = locatorUtils.getElementByTextContains(page, 'Privacy Policy');
        this.logout = locatorUtils.getLocator(page, 'li[aria-label="Logout"]');
        this.chatWidgetMinimize = locatorUtils.getLocator(page, 'div[id="min_window"]');
    }
}
