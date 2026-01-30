import { ConfigUtil } from "../../../src/config/config";
import { test } from "../../../src/fixtures/testFixtures";

test("Login and Logout Test", async ({ loginPage, homePage }) => {
  await loginPage.navigateToLoginPage();
  await loginPage.performLogin(ConfigUtil.getEnvVar("USER"), ConfigUtil.getEnvVar("PASSWORD"));
  await loginPage.verifyErrorMessageDisplayed();
  await homePage.verifyHomePageLoaded();
  await loginPage.performLogout();
  await loginPage.verifyLoginPageLoaded();
});
