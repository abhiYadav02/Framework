"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const testFixtures_1 = require("../../../src/fixtures/testFixtures");
(0, testFixtures_1.test)("Login and Logout Test", async ({ loginPage, homePage, config }) => {
    const username = config.getEnvVar("USERNAME");
    const password = config.getEnvVar("PASSWORD");
    await loginPage.navigateToLoginPage();
    await loginPage.performLogin(username, password);
    await homePage.verifyHomePageLoaded();
    // await homePage.performLogout();
    // await loginPage.verifyLoginPageLoaded();
});
