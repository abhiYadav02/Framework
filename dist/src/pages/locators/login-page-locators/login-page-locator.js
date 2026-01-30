"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LoginLocators = void 0;
const LocatorUtils_1 = require("../../../utils/LocatorUtils");
class LoginLocators {
    constructor(page) {
        this.username = LocatorUtils_1.locatorUtils.getLocator(page, '#email');
        this.password = LocatorUtils_1.locatorUtils.getLocator(page, '#pwd');
        this.loginBtn = LocatorUtils_1.locatorUtils.getElementByRole(page, 'button', 'Login');
        this.errorMsg = LocatorUtils_1.locatorUtils.getLocator(page, '[data-test="error"]');
        this.rememberMe = LocatorUtils_1.locatorUtils.getLocator(page, 'input[type="checkbox"]');
        this.forgotPasswordLink = LocatorUtils_1.locatorUtils.getElementByTextContains(page, 'Forgot Password?');
        this.termAndConditionLink = LocatorUtils_1.locatorUtils.getElementByTextContains(page, 'Terms and Conditions');
        this.privacyPolicyLink = LocatorUtils_1.locatorUtils.getElementByTextContains(page, 'Privacy Policy');
        this.logout = LocatorUtils_1.locatorUtils.getLocator(page, 'li[aria-label="Logout"]');
    }
}
exports.LoginLocators = LoginLocators;
