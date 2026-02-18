import { ConfigUtil } from "../../../src/config/config";
import { test } from "../../../src/fixtures/testFixtures";
import { createCustomerData, CustomerData } from "../../../src/test-data/customer.data";
import { readExcelFile } from "../../../src/utils/ReadExcelFile";

let testData: Record<string, any>[];
let customerData: CustomerData;
let problemCodeDetails: any;

test('Work Order', async ({ loginPage, homePage, addCustomerPage, customerDetailsPage, workorderPage, workOrderPageSettings, commonPage }) => {

    customerData = createCustomerData();
    testData = await readExcelFile('src/test-data/Add Customer Data.xlsx', 'Add Customer');

    await test.step('TC-001 - Validate Name, Description, Mobile, Phone, and Email Auto-Population in Work Order',
        async () => {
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
                customerData.siteNote!,
                testData[0]["Lead_Source"],
                testData[0]["Tax_Group"],
                testData[0]["Markup"],
                testData[0]["Labor_Rate_Type"],
                testData[0]["Sales_Rep"]
            );
            await addCustomerPage.clickOnPurchaseOrderRequiredToggle();
            await addCustomerPage.checkContactTypeOptions();
            await addCustomerPage.fillPrimaryContactInformation(
                customerData.contactDescription!,
                customerData.mobileNumber!,
                customerData.phoneNumber!,
                customerData.email!
            );
            await addCustomerPage.clickSaveButton();
            await addCustomerPage.verifyDataSavedSuccessfullyMessageDisplayed();
            await customerDetailsPage.verifyCustomerDetailsPageLoaded(customerData.addressLine1!);
            await customerDetailsPage.clickNewWorkOrderButton();
            await workorderPage.verifyAutoFillContactInformationFields(
                customerData.contactDescription!,
                customerData.mobileNumber!,
                customerData.phoneNumber!,
                customerData.email!
            );
        });

    await test.step('TC-002 - Verify User is able to create a Work order for the corresponding customer', async () => {
        await workorderPage.waitForWorkOrderPageLoad();
        await workorderPage.verifyMandatoryPONumber();
    });

    await test.step('TC-003 - Verify only active Problem Codes are displayed in the Problem Code dropdown', async () => {
        await test.step('TC-004 - Verify selecting a Problem Code auto-populates Class, Estimated Time, and Priority', async () => {
            await test.step('TC-005 - Verify Problem Reported populated based on problem code selected', async () => {
                await test.step('TC-006 - Verify Problem Reported populated based on problem code selected.', async () => {
                    await workorderPage.fillProblemCode(problemCodeDetails.problemCode);
                    await workorderPage.verifyAutoFillProblemCodeFields(
                        problemCodeDetails.class,
                        problemCodeDetails.duration,
                        problemCodeDetails.dispatchPriority,
                        problemCodeDetails.problemReported
                    );
                });
            });
        });
    });

    await test.step('TC-007 - Verify Auto-fill for Lead Source, Markup, and Labor Rate Type', async () => {
        await workorderPage.verifyLeadSourceAutoFilled(testData[0]["Lead_Source"]);
        await workorderPage.verifyAutoFillMarkup(testData[0]["Markup"]);
        await workorderPage.verifyAutoFillLaborRateType(testData[0]["Labor_Rate_Type"]);
    });
});
