"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LoginPageAction = void 0;
const login_page_locator_1 = require("../../locators/login-page-locators/login-page-locator");
const WebActionUtil_1 = require("../../../utils/WebActionUtil");
class LoginPageAction {
    constructor(page) {
        this.page = page;
        this.locators = new login_page_locator_1.LoginLocators(page);
        this.actions = WebActionUtil_1.WebActionUtil.getInstance(page);
    }
    /**
     * Navigates to the login page.
     */
    async navigateToLoginPage() {
        await this.actions.goto('/');
        await this.actions.expectUrlContains('/login');
    }
    /**
     * Logs in with the provided username and password.
     * @param username - Login username.
     * @param password - Login password.
     */
    async performLogin(username, password) {
        await this.actions.clearAndTypeText(this.locators.username, username);
        await this.actions.clearAndTypeText(this.locators.password, password);
        await this.actions.click(this.locators.loginBtn);
    }
    /**
     * Performs logout by clicking the logout button.
     */
    async performLogout() {
        await this.actions.click(this.locators.logout);
    }
}
exports.LoginPageAction = LoginPageAction;
