import { Page } from '@playwright/test';
import { WebActionUtil } from '../../../utils/WebActionUtil';
import { LoginPageLocators } from '../../locators/login-page-locator';
import { HomePageLocators } from '../../locators/home-page-locator';

export class LoginPageAction {
    private readonly locators: LoginPageLocators;
    private readonly homePageLocators: HomePageLocators;
    private readonly actions: WebActionUtil;

    constructor(page: Page) {
        this.locators = new LoginPageLocators(page);
        this.homePageLocators = new HomePageLocators(page);
        this.actions = WebActionUtil.getInstance(page);
    }

    /**
     * Navigates to the login page.
     */
    public async navigateToLoginPage(): Promise<void> {
        await this.actions.goto('/');
        await this.actions.expectUrlContains('/login');
    }

    /**
     * Logs in with the provided username and password.
     * @param username - Login username.
     * @param password - Login password.
     */
    public async performLogin(username: string, password: string): Promise<void> {
        await this.actions.clearAndTypeText(this.locators.username, username);
        await this.actions.clearAndTypeText(this.locators.password, password);
        await this.actions.click(this.locators.loginBtn);
    }

    /**
     * Verifies if an error message is displayed after login attempt.
     */
    public async verifyErrorMessageDisplayed(): Promise<void> {
        let popupAppeared = false;
        try {
            await this.locators.errorMsg.waitFor({ state: 'visible', timeout: 3000 });
            popupAppeared = true;
        } catch {
            popupAppeared = false;
        }
        if (popupAppeared) {
            await this.actions.waitForElementHidden(this.locators.errorMsg);
            await this.actions.click(this.locators.loginBtn);
        }
    }

    /**
     * Performs logout by clicking the logout button.
     */
    public async performLogout(): Promise<void> {
        await this.actions.click(this.homePageLocators.user_block);
        await this.actions.click(this.locators.logout);
    }

    /**
     * Verifies that the login page is loaded by checking the URL.
     */
    public async verifyLoginPageLoaded(): Promise<void> {
        await this.actions.waitForPageLoad();
        await this.actions.expectUrlContains('/login');
    }
}
