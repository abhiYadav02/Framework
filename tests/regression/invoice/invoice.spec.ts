import { ConfigUtil } from "../../../src/config/config";
import { test } from "../../../src/fixtures/testFixtures";
import { createCustomerData, CustomerData } from "../../../src/test-data/customer.data";
import { FakerUtil } from "../../../src/utils/FakerUtil";
import { readExcelFile } from "../../../src/utils/ReadExcelFile";

let testData: Record<string, any>[];
let customerData: CustomerData;
let problemCodeDetails: any;

test('Invoice Flow without work order', async ({ loginPage, homePage, addCustomerPage, customerDetailsPage, workorderPage, commonPage, workOrderPageSettings, workorderDetailsPage, invoicePageAction }) => {

    customerData = createCustomerData();
    testData = await readExcelFile('src/test-data/Add Customer Data.xlsx', 'Add Customer');

    await test.step('TC-001 - Verify the successful popup message, customer name and address.', async () => {
        await test.step('TC-002 - Verify that the data is reflected on the Work Order details page.', async () => {
            await loginPage.navigateToLoginPage();
            await loginPage.performLogin(ConfigUtil.getEnvVar('USER'), ConfigUtil.getEnvVar('PASSWORD'));
            await loginPage.verifyErrorMessageDisplayed();
            await homePage.verifyHomePageLoaded();

            await commonPage.clickOnMasterMenu();
            await workOrderPageSettings.navigateToWorkOrderProblemCodes();
            await workOrderPageSettings.clickOnActiveEditButton(0);
            problemCodeDetails = await workOrderPageSettings.getAllDetailsOfProblemCode();
            await commonPage.clickOnCloseButton();
            await commonPage.clickOnHomeMenu();

            await homePage.navigateToCustomersSection();
            await addCustomerPage.verifyCustomersPageLoaded();
            await addCustomerPage.clickAddCustomerButton();
            await addCustomerPage.fillFirstAndLastName(customerData.firstName!, customerData.lastName!);
            await addCustomerPage.fillCompanyName(customerData.companyName!);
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
            await addCustomerPage.clickOnPurchaseOrderRequiredToggle();
            await addCustomerPage.checkContactTypeOptions();
            await addCustomerPage.fillPrimaryContactInformation(
                FakerUtil.getNameOrDescription(),
                customerData.mobileNumber!,
                customerData.phoneNumber!,
                customerData.email!
            );
            await addCustomerPage.clickSaveButton();
            await addCustomerPage.verifyDataSavedSuccessfullyMessageDisplayed();
            await customerDetailsPage.verifyCustomerDetailsPageLoaded(customerData.addressLine1!);

            await customerDetailsPage.clickOnTab('Invoice');
            await commonPage.clickButtonByText("New Invoice");
            await invoicePageAction.verifyCreateCustomerInvoiceHeader();
            await workorderPage.fillPONumber(customerData.poNumber!);
            await commonPage.clickButtonByText("Create");
            await invoicePageAction.verifyCustomerInvoiceSuccessToastMessage();
            await invoicePageAction.clickAddItemButton();
            await invoicePageAction.verifyItemSearchHeader();
            const firstItemName = await invoicePageAction.searchAndGetFirstItemName(" ");
            await invoicePageAction.selectFirstItem();
            await invoicePageAction.verifyItemAddedToInvoice(firstItemName);
            await invoicePageAction.clickSaveButton();
            await invoicePageAction.verifySuccessToastMessage();
            await invoicePageAction.verifyInvoiceTabDetails(customerData.companyName!, customerData.addressLine1!);
        });
    });

    await test.step('TC-003 - Verify the status is updated to Posted on the Work Order page.', async () => {
        await invoicePageAction.clickChangeStatusButton();
        await invoicePageAction.waitForChangeStatusHeader();
        await invoicePageAction.selectStatus("Work Completed");
        await invoicePageAction.clickOnChangeStatusButton("Post to SF");
        await invoicePageAction.verifyStatusUpdate("Posted");
    });
});

test.only('Invoice Flow with work order', async ({ loginPage, homePage, addCustomerPage, customerDetailsPage, workorderPage, commonPage, workOrderPageSettings, workorderDetailsPage, invoicePageAction }) => {

    customerData = createCustomerData();
    testData = await readExcelFile('src/test-data/Add Customer Data.xlsx', 'Add Customer');

    await test.step('TC-004 - Add all items and save and verify the flow from the Work Order page.', async () => {

        await loginPage.navigateToLoginPage();
        await loginPage.performLogin(ConfigUtil.getEnvVar('USER'), ConfigUtil.getEnvVar('PASSWORD'));
        await loginPage.verifyErrorMessageDisplayed();
        await homePage.verifyHomePageLoaded();

        await commonPage.clickOnMasterMenu();
        await workOrderPageSettings.navigateToWorkOrderProblemCodes();
        await workOrderPageSettings.clickOnActiveEditButton(0);
        problemCodeDetails = await workOrderPageSettings.getAllDetailsOfProblemCode();
        await commonPage.clickOnCloseButton();
        await commonPage.clickOnHomeMenu();

        await homePage.navigateToCustomersSection();
        await addCustomerPage.verifyCustomersPageLoaded();
        await addCustomerPage.clickAddCustomerButton();
        await addCustomerPage.fillFirstAndLastName(customerData.firstName!, customerData.lastName!);
        await addCustomerPage.fillCompanyName(customerData.companyName!);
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
        await addCustomerPage.clickOnPurchaseOrderRequiredToggle();
        await addCustomerPage.checkContactTypeOptions();
        await addCustomerPage.fillPrimaryContactInformation(
            FakerUtil.getNameOrDescription(),
            customerData.mobileNumber!,
            customerData.phoneNumber!,
            customerData.email!
        );
        await addCustomerPage.clickSaveButton();
        await addCustomerPage.verifyDataSavedSuccessfullyMessageDisplayed();
        await customerDetailsPage.verifyCustomerDetailsPageLoaded(customerData.addressLine1!);
        await customerDetailsPage.clickNewWorkOrderButton();
        await workorderPage.verifyMandatoryPONumber();
        await workorderPage.fillProblemCode(problemCodeDetails.problemCode);
        await workorderPage.verifyAutoFillProblemCodeFields(
            problemCodeDetails.class,
            problemCodeDetails.duration,
            problemCodeDetails.dispatchPriority,
            problemCodeDetails.problemReported
        );
        await workorderPage.fillPONumber(customerData.poNumber!);
        await workorderPage.verifyScheduleNowButtonEnabled();
        await workorderPage.clickSaveButton();
        await workorderDetailsPage.waitForWorkOrderDetailsPageLoad();
        await workorderDetailsPage.verifyWorkOrderStatusIsOpen();
        await workorderDetailsPage.verifyCustomerAddressHeader(customerData.companyName!);

        await customerDetailsPage.clickOnTab('Invoice');
        await invoicePageAction.clickAddItemButton();
        await invoicePageAction.verifyItemSearchHeader();
        const firstItemName = await invoicePageAction.searchAndGetFirstItemName(" ");
        await invoicePageAction.selectFirstItem();
        await invoicePageAction.verifyItemAddedToInvoice(firstItemName);
        await invoicePageAction.clickSaveButton();
        await invoicePageAction.verifySuccessToastMessage();
        await invoicePageAction.verifyInvoiceTabDetails(customerData.companyName!, customerData.addressLine1!);
    });

    await test.step('TC-005 - Verify the status is updated to Posted on the Work Order page.', async () => {
        await invoicePageAction.clickChangeStatusButton();
        await invoicePageAction.waitForChangeStatusHeader();
        await invoicePageAction.selectStatus("Work Completed");
        await invoicePageAction.clickOnChangeStatusButton("Post to SF");
        await invoicePageAction.verifyStatusUpdate("Posted");
    });
});
