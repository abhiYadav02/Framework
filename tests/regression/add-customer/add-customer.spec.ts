import { ConfigUtil } from "../../../src/config/config";
import { test } from "../../../src/fixtures/testFixtures";
import { FakerUtil } from "../../../src/utils/FakerUtil";
import { readExcelFile } from "../../../src/utils/ReadExcelFile";

let testData: Record<string, any>[];

test.only('Add Customer Flow', async ({ loginPage, homePage, addCustomerPage }) => {

    testData = await readExcelFile('src/test-data/Add Customer Data.xlsx', 'Add Customer');

    await test.step('TC-001 - Verify Login and Error Message', async () => {
        await loginPage.navigateToLoginPage();
        await loginPage.performLogin(
            ConfigUtil.getEnvVar('USER'),
            ConfigUtil.getEnvVar('PASSWORD')
        );
        await loginPage.verifyErrorMessageDisplayed();
        await homePage.verifyHomePageLoaded();
    });

    await test.step('TC-002 - Verify Display name with First Name and Last Name', async () => {
        await homePage.navigateToCustomersSection();
        await addCustomerPage.verifyCustomersPageLoaded();
        await addCustomerPage.clickAddCustomerButton();
        await addCustomerPage.fillFirstAndLastName(
            FakerUtil.getFirstName(),
            FakerUtil.getLastName()
        );
    });

    await test.step('TC-003 - Verify Display name with Company Name', async () => {
        await addCustomerPage.fillCompanyName(
            FakerUtil.getCompanyName()
        );
    });

    await test.step('TC-004 - Verify Address of Billing Address Section is same as Site Information Address if Yes', async () => {
        await addCustomerPage.fillCustomerType(testData[0]["Customer_Type"]);
        await addCustomerPage.fillSiteInformationSection(
            FakerUtil.getAddressLine1(),
            FakerUtil.getAddressLine2(),
            FakerUtil.getCity(),
            FakerUtil.getStateCode(),
            FakerUtil.getZipCode(),
            testData[0]["Zone"],
            FakerUtil.getSiteNote(),
            testData[0]["Lead_Source"],
            testData[0]["Tax_Group"],
            testData[0]["Markup"],
            testData[0]["Labor_Rate_Type"],
            testData[0]["Sales_Rep"]
        );
        await addCustomerPage.verifySameAsBillingAddressToggleYes();
    });

    await test.step('TC-005 - Verify Mandatory Contact Information When Contact on Primary Options Are Selected', async () => {
        await addCustomerPage.checkContactTypeOptions();
        await addCustomerPage.clickSaveButton();
        await addCustomerPage.verifyPrimaryContactValidationMessagesDisplayed();
    });

    await test.step('TC-006 - Verify Primary Contact Is Auto Filled From Billing Address Fields', async () => {
        await addCustomerPage.checkContactTypeOptions();
        await addCustomerPage.fillPrimaryContactInformation(
            FakerUtil.getMobileNumber(),
            FakerUtil.getPhoneNumber(),
            FakerUtil.getEmail()
        );
        await addCustomerPage.verifyPrimaryContactValidationMessagesDisplayed();
    });

    // await test.step('TC-025 - Verify Logout Test', async () => {
    //     await homePage.performLogout();
    //     await loginPage.verifyLoginPageLoaded();
    // });
});
