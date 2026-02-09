import { ConfigUtil } from "../../../src/config/config";
import { test } from "../../../src/fixtures/testFixtures";
import { FakerUtil } from "../../../src/utils/FakerUtil";
import { readExcelFile } from "../../../src/utils/ReadExcelFile";
import { createCustomerData, CustomerData } from "../../../src/test-data/customer.data";
import { CustomerJsonStore } from "../../../src/test-data/CustomerJsonStore";

let testData: Record<string, any>[];
let customerData: CustomerData;

test('Add Customer Flow', async ({ loginPage, homePage, addCustomerPage, customerDetailsPage, customerListPage }) => {

    customerData = createCustomerData();
    testData = await readExcelFile('src/test-data/Add Customer Data.xlsx', 'Add Customer');
    const customer = CustomerJsonStore.getLatestCustomer();

    await test.step('TC-001 - Verify Login and Error Message', async () => {
        await loginPage.navigateToLoginPage();
        await loginPage.performLogin(ConfigUtil.getEnvVar('USER'), ConfigUtil.getEnvVar('PASSWORD'));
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

    await test.step('TC-004 - Verify Sub Customer Creation and Display Based on Selection', async () => {
        await addCustomerPage.fillisSubCustomer(customer.companyName!);
        await addCustomerPage.verifySameAsBillingAddressToggleNo();
        await addCustomerPage.verifySubCustomerBillingAddress(
            FakerUtil.getNameOrDescription(),
            customer.addressLine1!,
            customer.addressLine2!,
            customer.city!,
            customer.zipCode!
        );
        await addCustomerPage.removeIsSubCustomerSelection();
    });

    await test.step('TC-005 - Verify Address of Billing Address Section is same as Site Information Address if Yes', async () => {
        await addCustomerPage.fillCustomerType(testData[0]["Customer_Type"]);
        await addCustomerPage.fillSiteInformationSection(
            customerData.addressLine1!,
            customerData.addressLine2!,
            customerData.city!,
            customerData.stateName!,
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

    await test.step('TC-006 - Verify Mandatory Contact Information When Contact on Primary Options Are Selected', async () => {
        await addCustomerPage.checkContactTypeOptions();
        await addCustomerPage.clickSaveButton();
        await addCustomerPage.verifyPrimaryContactErrorMessagesDisplayed();
    });

    await test.step('TC-007 - Verify Primary Contact Is Auto Filled From Billing Address Fields', async () => {
        await addCustomerPage.checkContactTypeOptions();
        await addCustomerPage.fillPrimaryContactInformation(
            FakerUtil.getNameOrDescription(),
            customerData.mobileNumber!,
            customerData.phoneNumber!,
            customerData.email!
        );
        await addCustomerPage.verifyPrimaryContactAutoFilledFromBillingAddress();
    });

    await test.step('TC-008 - Verify Successful Customer Creation and Navigation to customer details page', async () => {
        await addCustomerPage.clickSaveButton();
        await addCustomerPage.verifyDataSavedSuccessfullyMessageDisplayed();
        await customerDetailsPage.verifyCustomerDetailsPageLoaded(customerData.addressLine1!);
    });

    await test.step('TC-009 - Verify Newly Created Customers Are Listed on the Customer Listing Page', async () => {
        await customerListPage.verifyCustomerPresentInList(customerData.companyName!);
    });

    await test.step('TC-010 - Verify User Can View Customer Address on Customer Details Page', async () => {
        await test.step('TC-011 - Verify user is able to navigate through Customer Details page by selecting the Customer Name', async () => {
            await customerListPage.clickCustomerByName(customerData.companyName!);
            await customerDetailsPage.waitForCustomerDetailsPageLoad();
            await customerDetailsPage.verifyCustomerAddressOnDetailsPage(
                customerData.addressLine1! +
                ", " + customerData.addressLine2! +
                ", " + customerData.city! +
                ", " + customerData.stateName! +
                ", " + customerData.zipCode!
            );
            await CustomerJsonStore.save(customerData);
        });
    });
});

test('TC-012 - Verify customer suggestions on Last Name and Address Line 1 input', async ({ loginPage, homePage, addCustomerPage }) => {

    const customer = CustomerJsonStore.getLatestCustomer();

    await loginPage.navigateToLoginPage();
    await loginPage.performLogin(ConfigUtil.getEnvVar('USER'), ConfigUtil.getEnvVar('PASSWORD'));
    await loginPage.verifyErrorMessageDisplayed();
    await homePage.verifyHomePageLoaded();
    await homePage.navigateToCustomersSection();
    await addCustomerPage.verifyCustomersPageLoaded();
    await addCustomerPage.clickAddCustomerButton();
    await addCustomerPage.verifySuggestedCustomer(customer.lastName!, 'lastName');
    await addCustomerPage.verifySuggestedCustomerByAddressLine(customer.addressLine1!, 'addressLine1');
});

