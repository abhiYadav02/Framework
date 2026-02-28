import { Locator, Page } from "@playwright/test";
import { locatorUtils } from "../../../utils/LocatorUtils";

/**
 * Locators for the Add Customer page.
 */
export class AddCustomerPageLocators {
    public readonly firstNameInput: Locator;
    public readonly lastNameInput: Locator;
    public readonly companyNameInput: Locator;
    public readonly displayNameInput: Locator;
    public readonly customerTypeInput: Locator;
    public readonly isSubCustomerInput: Locator;
    public readonly addressLine1Input: Locator;
    public readonly addressLine2Input: Locator;
    public readonly cityInput: Locator;
    public readonly stateCodeInput: Locator;
    public readonly zipInput: Locator;
    public readonly zoneInput: Locator;
    public readonly siteNoteTextarea: Locator;
    public readonly leadSourceInput: Locator;
    public readonly taxGroupInput: Locator
    public readonly markupInput: Locator;
    public readonly laborRateTypeInput: Locator;
    public readonly salesRepInput: Locator;
    public readonly sameAsBillingAddressToggle: Locator;
    public readonly purchaseOrderRequiredToggle: Locator;
    public readonly billFromOfficeToggle: Locator;
    public readonly sameAsBillingAddressLabel: Locator;
    public readonly billingAddressSection: Locator;
    public readonly billingAddressLine1Input: Locator;
    public readonly billingAddressLine2Input: Locator;
    public readonly billingCityInput: Locator
    public readonly billingStateCodeInput: Locator;
    public readonly billingZipInput: Locator;
    public readonly nameOrDescriptionInput: Locator;
    public readonly primaryMobileInput: Locator;
    public readonly billingMobileInput: Locator
    public readonly primaryPhoneInput: Locator;
    public readonly billingPhoneInput: Locator
    public readonly primaryEmailInput: Locator;
    public readonly billingEmailInput: Locator;
    public readonly contactTypeSmsCheckbox: Locator;
    public readonly contactTypePhoneCheckbox: Locator
    public readonly contactTypeEmailCheckbox: Locator;
    public readonly primaryMobileLabelRequired: Locator;
    public readonly primaryPhoneLabelRequired: Locator
    public readonly primaryEmailLabelRequired: Locator;
    public readonly addAdditionalContactButton: Locator;
    public readonly saveButton: Locator;
    public readonly cancelButton: Locator;
    public readonly primaryContactRequiredError: Locator;
    public readonly primaryContactRequiredErrors: Locator;
    public readonly dataSavedSuccessfullyMessage: Locator;
    public readonly suggestedCustomers: Locator;

    /**
     * Initializes locators for the Add Customer page.
     * @param page The Playwright Page object.
     */
    constructor(page: Page) {
        this.firstNameInput = locatorUtils.getLocator(page, '//div[contains(text(),"Billing Address")]/preceding::input[@placeholder="First Name"]');
        this.lastNameInput = locatorUtils.getLocator(page, '//div[contains(text(),"Billing Address")]/preceding::input[@placeholder="Last Name"]');
        this.companyNameInput = locatorUtils.getLocator(page, '//div[contains(text(),"Billing Address")]/preceding::input[@placeholder="Company Name"]');
        this.displayNameInput = locatorUtils.getLocator(page, '//div[contains(text(),"Billing Address")]/preceding::input[@placeholder="Display Name"]');
        this.customerTypeInput = locatorUtils.getLocator(page, "//label[contains(text(),'Customer Type')]/parent::*//input");
        this.isSubCustomerInput = locatorUtils.getLocator(page, "//label[contains(text(),'Is a Sub Customer of')]/parent::*//input");
        this.addressLine1Input = locatorUtils.getLocator(page, "//label[contains(text(),'Address Line 1 ')]/parent::*//input");
        this.addressLine2Input = locatorUtils.getLocator(page, '//div[contains(text(),"Billing Address")]/preceding::input[@placeholder="Address Line 2"]');
        this.cityInput = locatorUtils.getLocator(page, '//div[contains(text(),"Billing Address")]/preceding::input[@placeholder="City"]');
        this.stateCodeInput = locatorUtils.getLocator(page, '//div[contains(text(),"Billing Address")]/preceding::input[@placeholder="State"]');
        this.zipInput = locatorUtils.getLocator(page, '//div[contains(text(),"Billing Address")]/preceding::input[@placeholder="Zip"]');
        this.zoneInput = locatorUtils.getLocator(page, "//label[contains(text(),'Zone')]/parent::*//input");
        this.siteNoteTextarea = locatorUtils.getLocator(page, "//label[contains(text(),'Site Note')]/parent::*//textarea");
        this.leadSourceInput = locatorUtils.getLocator(page, "//label[contains(text(),'Lead Source')]/parent::*//input");
        this.taxGroupInput = locatorUtils.getLocator(page, "//label[contains(text(),'Tax Group')]/parent::*//input");
        this.markupInput = locatorUtils.getLocator(page, "//label[contains(text(),'Markup')]/parent::*//input");
        this.laborRateTypeInput = locatorUtils.getLocator(page, "//label[contains(text(),'Labor Rate Type')]/parent::*//input");
        this.salesRepInput = locatorUtils.getLocator(page, "//label[contains(text(),'Sales Rep')]/parent::*//input");
        this.purchaseOrderRequiredToggle = locatorUtils.getLocator(page, '//input[@formcontrolname="is_po" and @id="myonoffswitch1"]/following-sibling::label');
        this.sameAsBillingAddressToggle = locatorUtils.getLocator(page, '//input[@formcontrolname="same_as_billing_address" and @id="myonoffswitch2"]');
        this.billFromOfficeToggle = locatorUtils.getLocator(page, '//input[@formcontrolname="bill_from_office" and @type="checkbox"]');
        this.sameAsBillingAddressLabel = locatorUtils.getLocator(page, '//input[@formcontrolname="same_as_billing_address" and @id="myonoffswitch2"]/following::label[@class="onoffswitch-label"]');
        this.billingAddressSection = locatorUtils.getLocator(page, '//div[contains(text(),"Billing Address")]');
        this.billingAddressLine1Input = locatorUtils.getLocator(page, '//div[contains(text(),"Billing Address")]/following::input[@placeholder="Address Line 1"]');
        this.billingAddressLine2Input = locatorUtils.getLocator(page, '//div[contains(text(),"Billing Address")]/following::input[@placeholder="Address Line 2"]');
        this.billingCityInput = locatorUtils.getLocator(page, '//div[contains(text(),"Billing Address")]/following::input[@placeholder="City"]');
        this.billingStateCodeInput = locatorUtils.getLocator(page, '//div[contains(text(),"Billing Address")]/following::input[@placeholder="State"]');
        this.billingZipInput = locatorUtils.getLocator(page, '//div[contains(text(),"Billing Address")]/following::input[@placeholder="Zip"]');
        this.nameOrDescriptionInput = locatorUtils.getLocator(page, '//input[@placeholder="Name / Description"]');
        this.primaryMobileInput = locatorUtils.getLocator(page, '//h3[contains(text(),"Contact Information")]/following::input[@placeholder="Mobile"]');
        this.billingMobileInput = locatorUtils.getLocator(page, '//h3[contains(text(),"Contact Information")]/preceding::input[@placeholder="Mobile"]');
        this.primaryPhoneInput = locatorUtils.getLocator(page, '//h3[contains(text(),"Contact Information")]/following::input[@placeholder="Phone"]');
        this.billingPhoneInput = locatorUtils.getLocator(page, '//h3[contains(text(),"Contact Information")]/preceding::input[@placeholder="Phone"]');
        this.primaryEmailInput = locatorUtils.getLocator(page, '//h3[contains(text(),"Contact Information")]/following::input[@placeholder="Email"]');
        this.billingEmailInput = locatorUtils.getLocator(page, '//h3[contains(text(),"Contact Information")]/preceding::input[@placeholder="Email"]');
        this.contactTypeSmsCheckbox = locatorUtils.getLocator(page, '//input[@type="checkbox" and @formcontrolname="contact_type_sms"]');
        this.contactTypePhoneCheckbox = locatorUtils.getLocator(page, '//input[@type="checkbox" and @formcontrolname="contact_type_phone"]');
        this.contactTypeEmailCheckbox = locatorUtils.getLocator(page, '//input[@type="checkbox" and @formcontrolname="contact_type_email"]');
        this.primaryMobileLabelRequired = locatorUtils.getLocator(page, '//h3[contains(text(),"Contact Information")]/following::label[contains(text(),"Mobile")]/child::span[text()="*"]');
        this.primaryPhoneLabelRequired = locatorUtils.getLocator(page, '//h3[contains(text(),"Contact Information")]/following::label[contains(text(),"Phone")]/child::span[text()="*"]');
        this.primaryEmailLabelRequired = locatorUtils.getLocator(page, '//h3[contains(text(),"Contact Information")]/following::label[contains(text(),"Email")]/child::span[text()="*"]');
        this.saveButton = locatorUtils.getLocator(page, '//button[@type="submit"]');
        this.cancelButton = locatorUtils.getLocator(page, '//button[@type="button" and contains(text(),"Cancel")]');
        this.primaryContactRequiredError = locatorUtils.getLocator(page, '//div[text()="Error"]/following-sibling::div[text()="Primary contact is required"]');
        this.primaryContactRequiredErrors = locatorUtils.getLocator(page, `(//div[text()='Error'])[last()]`);
        this.dataSavedSuccessfullyMessage = locatorUtils.getLocator(page, '//div[text()="Success"]/following-sibling::div[text()="Data saved successfully"]');
        this.suggestedCustomers = locatorUtils.getLocator(page, '//h1[text()="Suggested Customers"]/following::div/child::div[contains(@class,"suggested-customer")]');
        this.addAdditionalContactButton = locatorUtils.getLocator(page, '//button[contains(text(),"Add")]');
    }
}
