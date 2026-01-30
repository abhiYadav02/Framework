"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.HomePageLocators = void 0;
const LocatorUtils_1 = require("../../../utils/LocatorUtils");
class HomePageLocators {
    constructor(page) {
        this.user_block = LocatorUtils_1.locatorUtils.getLocator(page, '.user-name.inline-block.v-align-middle');
        this.customers_block = LocatorUtils_1.locatorUtils.getLocator(page, "div[title='Customers']");
    }
}
exports.HomePageLocators = HomePageLocators;
