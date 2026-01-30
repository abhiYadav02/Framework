"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PageFactory = void 0;
const login_page_actions_1 = require("../src/pages/actions/login-page-actions/login-page-actions");
const home_page_action_1 = require("../src/pages/actions/home-page-actions/home-page-action");
class PageFactory {
    constructor(page) {
        this.page = page;
    }
    get loginPage() {
        if (!this._loginPage) {
            this._loginPage = new login_page_actions_1.LoginPageAction(this.page);
        }
        return this._loginPage;
    }
    get homePage() {
        if (!this._homePage) {
            this._homePage = new home_page_action_1.HomePageActions(this.page);
        }
        return this._homePage;
    }
}
exports.PageFactory = PageFactory;
