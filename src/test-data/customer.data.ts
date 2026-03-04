import { FakerUtil } from '../utils/FakerUtil';

export interface CustomerData {
  firstName?: string;
  lastName?: string;
  companyName?: string;
  email?: string;
  mobileNumber?: string;
  phoneNumber?: string;
  addressLine1?: string;
  addressLine2?: string;
  city?: string;
  stateCode?: string;
  stateName?: string;
  zipCode?: string;
  contactDescription?: string;
  siteNote?: string;
  updatedSiteNote?: string;
  secondContactDescription?: string;
  secondMobileNumber?: string;
  secondPhoneNumber?: string;
  secondEmail?: string;
  poNumber?: string;
}

/**
 * Creates valid customer data for UI/API tests
 */
export function createCustomerData(
  overrides?: Partial<CustomerData>
): CustomerData {
  const siteNote = FakerUtil.getSiteNote();
  return {
    firstName: FakerUtil.getFirstName(),
    lastName: FakerUtil.getLastName(),
    companyName: FakerUtil.getCompanyName(),
    email: FakerUtil.getEmail(),
    mobileNumber: FakerUtil.getMobileNumber(),
    phoneNumber: FakerUtil.getPhoneNumber(),
    addressLine1: FakerUtil.getAddressLine1(),
    addressLine2: FakerUtil.getAddressLine2(),
    city: FakerUtil.getCity(),
    stateCode: FakerUtil.getStateCode(),
    stateName: FakerUtil.getStateName(),
    zipCode: FakerUtil.getZipCode(),
    contactDescription: FakerUtil.getNameOrDescription(),
    siteNote: siteNote,
    updatedSiteNote: `${siteNote} - Updated ${Date.now()}`,
    secondContactDescription: FakerUtil.getNameOrDescription(),
    secondMobileNumber: FakerUtil.getMobileNumber(),
    secondPhoneNumber: FakerUtil.getPhoneNumber(),
    secondEmail: FakerUtil.getEmail(),
    poNumber: FakerUtil.getPONumber(),
    ...overrides,
  };
}
