import { faker } from '@faker-js/faker';

/**
 * Utility class for generating fake data using Faker library.
 */
export class FakerUtil {

    public static getFirstName(): string {
        const firstName = faker.person.firstName();
        return firstName;
    }

    public static getLastName(): string {
        const lastName = faker.person.lastName();
        return lastName;
    }

    public static getFullName(): string {
        const fullName = faker.person.fullName();
        return fullName;
    }

    public static getEmail(): string {
        const email = faker.internet.email().toLowerCase();
        return email;
    }

    public static getPassword(): string {
        const password = faker.internet.password();
        return password;
    }

    public static getPhoneNumber(): string {
        const phoneNumber = faker.phone.number();
        return phoneNumber;
    }

    public static getAddressLine1(): string {
        const addressLine1 = faker.location.streetAddress();
        return addressLine1;
    }

    public static getAddressLine2(): string {
        const addressLine2 = faker.location.secondaryAddress();
        return addressLine2;
    }

    public static getAddress(): string {
        const address = faker.location.streetAddress();
        return address;
    }

    public static getCity(): string {
        const city = faker.location.city();
        return city;
    }

    public static getZipCode(): string {
        const zipCode = faker.location.zipCode();
        return zipCode;
    }

    public static getCompanyName(): string {
        const companyName = faker.company.name();
        return companyName;
    }

    public static getJobTitle(): string {
        const jobTitle = faker.person.jobTitle();
        return jobTitle;
    }

    public static getRandomNumber(min: number, max: number): number {
        const randomNumber = faker.number.int({ min, max });
        return randomNumber;
    }
}
