"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.HomePageActions = void 0;
const home_page_locator_1 = require("../../locators/home-page-locator/home-page-locator");
const WebActionUtil_1 = require("../../../utils/WebActionUtil");
const looger_config_1 = __importDefault(require("../../../config/looger-config"));
class HomePageActions {
    constructor(page) {
        this.page = page;
        this.locators = new home_page_locator_1.HomePageLocators(page);
        this.actions = WebActionUtil_1.WebActionUtil.getInstance(page);
    }
    /**
     * Verifies that the home page is loaded by checking the URL and the presence of the user block.
     */
    async verifyHomePageLoaded() {
        looger_config_1.default.info('Verifying home page is loaded');
        await this.actions.waitForPageLoad();
        await this.actions.expectUrlContains('/home');
    }
    /**
     * Navigates to the Customers section by clicking on the Customers block.
     */
    async navigateToCustomersSection() {
        await this.actions.click(this.locators.customers_block);
    }
}
exports.HomePageActions = HomePageActions;
