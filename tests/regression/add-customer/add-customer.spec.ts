import { ConfigUtil } from "../../../src/config/config";
import { test } from "../../../src/fixtures/testFixtures";
import { FakerUtil } from "../../../src/utils/FakerUtil";
import { readExcelFile } from "../../../src/utils/ReadExcelFile";
import { createCustomerData, CustomerData } from "../../../src/test-data/customer.data";

let testData: Record<string, any>[];
let customerData: CustomerData;

test.only('Add Customer Flow', async ({ loginPage, homePage, addCustomerPage, customerDetailsPage, customerListPage }) => {

    customerData = createCustomerData();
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
            customerData.firstName!,
            customerData.lastName!
        );
    });

    await test.step('TC-003 - Verify Display name with Company Name', async () => {
        await addCustomerPage.fillCompanyName(customerData.companyName!);
    });

    await test.step('TC-004 - Verify Address of Billing Address Section is same as Site Information Address if Yes', async () => {
        await addCustomerPage.fillCustomerType(testData[0]["Customer_Type"]);
        await addCustomerPage.fillSiteInformationSection(
            customerData.addressLine1!,
            customerData.addressLine2!,
            customerData.city!,
            customerData.state!,
            customerData.zipCode!,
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
        await addCustomerPage.verifyPrimaryContactErrorMessagesDisplayed();
    });

    await test.step('TC-006 - Verify Primary Contact Is Auto Filled From Billing Address Fields', async () => {
        await addCustomerPage.checkContactTypeOptions();
        await addCustomerPage.fillPrimaryContactInformation(
            FakerUtil.getNameOrDescription(),
            customerData.mobileNumber!,
            customerData.phoneNumber!,
            customerData.email!
        );
        await addCustomerPage.verifyPrimaryContactAutoFilledFromBillingAddress();
    });

    await test.step('TC-007 - Verify Successful Customer Creation and Navigation to customer details page', async () => {
        await addCustomerPage.clickSaveButton();
        await addCustomerPage.verifyDataSavedSuccessfullyMessageDisplayed();
        await customerDetailsPage.verifyCustomerDetailsPageLoaded(customerData.companyName!);
    });

    await test.step('TC-008 - Verify Newly Created Customers Are Listed on the Customer Listing Page', async () => {
        await customerListPage.verifyCustomerPresentInList(customerData.companyName!);
    });

    await test.step('TC-009 - Verify User Can View Customer Address on Customer Details Page', async () => {
        await customerListPage.clickCustomerByName(customerData.companyName!);
        await customerDetailsPage.waitForCustomerDetailsPageLoad();
        await customerDetailsPage.verifyCustomerAddressOnDetailsPage(
            customerData.addressLine1! +
            ", " + customerData.addressLine2! +
            ", " + customerData.city! +
            ", " + customerData.state! +
            ", " + customerData.zipCode!
        );
    });

    await test.step('TC-018 - Verify Logout Test', async () => {
        await homePage.performLogout();
        //await loginPage.verifyLoginPageLoaded();
    });
});
