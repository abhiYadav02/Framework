import { ConfigUtil } from "../../../src/config/config";
import { test } from "../../../src/fixtures/testFixtures";
import { addItemData, ItemData } from "../../../src/test-data/customer.data";

let itemData: ItemData;

test('Verify Utility Buttons on Item List Page', async ({ loginPage, homePage, customerListPage }) => {
    await loginPage.navigateToLoginPage();
    await loginPage.performLogin(ConfigUtil.getEnvVar('USER'), ConfigUtil.getEnvVar('PASSWORD'));
    await loginPage.verifyErrorMessageDisplayed();
    await homePage.verifyHomePageLoaded();
    await homePage.navigateToItemSection();
    
    await test.step('Verify Print button click triggers print action on the Item List page', async () => {
        await customerListPage.verifyPrintFunctionality();
    });

    await test.step('Verify Export button click triggers export action on the Item List page', async () => {
        await customerListPage.verifyExportFunctionality();
    });
});

test("Verify Edit and View buttons on Item List Page", async ({ loginPage, homePage, utilityButtonsActions, inventoryPageAction }) => {

    itemData = addItemData();
    await loginPage.navigateToLoginPage();
    await loginPage.performLogin(ConfigUtil.getEnvVar('USER'), ConfigUtil.getEnvVar('PASSWORD'));
    await loginPage.verifyErrorMessageDisplayed();
    await homePage.verifyHomePageLoaded();
    await homePage.navigateToItemSection();
    await utilityButtonsActions.clickFirstEyeButton();
    await utilityButtonsActions.clickEditButton();
    await utilityButtonsActions.updateFieldsInEditMode(itemData.cost, itemData.serviceCharge, itemData.description);
    await inventoryPageAction.clickSaveButton();
    await utilityButtonsActions.verifyFieldsUpdated(itemData.cost, itemData.serviceCharge, itemData.description);
});