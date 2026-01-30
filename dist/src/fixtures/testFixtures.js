"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.expect = exports.test = void 0;
const test_1 = require("@playwright/test");
Object.defineProperty(exports, "expect", { enumerable: true, get: function () { return test_1.expect; } });
const home_page_action_1 = require("../pages/actions/home-page-actions/home-page-action");
const login_page_actions_1 = require("../pages/actions/login-page-actions/login-page-actions");
const looger_config_1 = __importDefault(require("../config/looger-config"));
const page_factory_1 = require("../../factory/page-factory");
const config_1 = require("../config/config");
exports.test = test_1.test.extend({
    loginPage: async ({ page }, use) => {
        const loginPage = new login_page_actions_1.LoginPageAction(page);
        await use(loginPage);
    },
    homePage: async ({ page }, use) => {
        const homePage = new home_page_action_1.HomePageActions(page);
        await use(homePage);
    },
    factory: async ({ page }, use) => {
        const factory = new page_factory_1.PageFactory(page);
        await use(factory);
    },
    config: async ({}, use) => {
        const config = new config_1.ConfigUtil();
        await use(config);
    },
    page: async ({ page }, use, testInfo) => {
        page.logger = (message, level = 'info') => {
            looger_config_1.default.log({
                level,
                message,
                testName: testInfo.title
            });
        };
        await use(page);
    }
});
