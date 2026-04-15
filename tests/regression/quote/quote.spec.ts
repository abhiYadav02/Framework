import { ConfigUtil } from "../../../src/config/config";
import { TEXT_CONFIG } from "../../../src/config/text-config";
import { test } from "../../../src/fixtures/testFixtures";
import { addItemData, createCustomerData, CustomerData, ItemData } from "../../../src/test-data/customer.data";
import { FakerUtil } from "../../../src/utils/FakerUtil";
import { readExcelFile } from "../../../src/utils/ReadExcelFile";

let testData: Record<string, any>[];
let customerData: CustomerData;

test.describe("Quote Page Regression Tests", () => {

    test("Verify New Quote Creation with Lead Source in Single Tab with Line Items and Save Functionality",
        async ({ loginPage, homePage, commonPage, customerDetailsPage, quotePageAction, addCustomerPage,
                 itemsListPageAction, servicePageAction, inventoryPageAction }) => {

            customerData = createCustomerData();
            testData = await readExcelFile('src/test-data/Add Customer Data.xlsx', 'Add Customer');

            await loginPage.navigateToLoginPage();
            await loginPage.performLogin(ConfigUtil.getEnvVar('USER'), ConfigUtil.getEnvVar('PASSWORD'));
            await loginPage.verifyErrorMessageDisplayed();
            await homePage.verifyHomePageLoaded();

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

            await test.step("TC001: Verify a new quote is created after selecting a valid Lead Source.", async () => {
                await customerDetailsPage.clickOnTab('Quotes');
                await quotePageAction.waitForQuotesPage();
                await quotePageAction.clickNewQuoteButton();
                await quotePageAction.verifyQuoteCreationPage();
                await quotePageAction.fillQuoteDetails(testData[0]["Lead_Source"], customerData.poNumber!);
                await quotePageAction.clickOnCreateQuoteButton();
                await quotePageAction.verifyQuoteCreationSuccess();
                const quoteNumber = await quotePageAction.getQuoteNumber();
                await quotePageAction.verifyCreatedQuote();
                console.log(`Quote Number ${quoteNumber} is created successfully with Lead Source: ${testData[0]["Lead_Source"]}`);
            });

            await test.step("TC002: Verify Single Tab mode is opened (no multiple tabs or duplication).", async () => {
                await quotePageAction.verifySingleTabMode();
            });

            await test.step("TC003: Verify all required fields in the quote header are validated.", async () => {
                await quotePageAction.verifyRequiredFieldValidation(
                    'Bill To',
                    customerData.companyName!,
                    customerData.addressLine1!,
                    'Markup',
                    testData[0]["Markup"]
                );
            });

            await test.step("TC004: Verify the Primary quote should be in a different colour.)", async () => {
                await quotePageAction.verifyPrimaryQuoteColor();
            });

            await test.step("TC005: Verify that the 'Create Work Order' button is visible when the status is changed to 'Accepted'.", async () => {
                await quotePageAction.selectFirstItem(' ');
                await commonPage.verifySuccessToastMessage(TEXT_CONFIG.en.item_added_to_quote_text);
                await quotePageAction.changeQuoteStatus('Accepted');
                await quotePageAction.verifyCreateWorkOrderButtonVisible();
            });

            await test.step("TC006: Verify that clicking the 'Create Work Order' button opens the Create Work Order popup.", async () => {
                await quotePageAction.verifyCreateWorkOrderButtonVisible();
                await quotePageAction.clickOnCreateWorkOrderButton();
                await quotePageAction.verifyCreateWorkOrderPopup();
            });
        });
});
