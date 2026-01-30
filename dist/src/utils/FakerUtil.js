"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FakerUtil = void 0;
const faker_1 = require("@faker-js/faker");
class FakerUtil {
    static getFirstName() {
        return faker_1.faker.person.firstName();
    }
    static getLastName() {
        return faker_1.faker.person.lastName();
    }
    static getFullName() {
        return faker_1.faker.person.fullName();
    }
    static getEmail() {
        return faker_1.faker.internet.email().toLowerCase();
    }
    static getPassword() {
        return faker_1.faker.internet.password();
    }
    static getPhoneNumber() {
        return faker_1.faker.phone.number();
    }
    static getAddressLine1() {
        return faker_1.faker.location.streetAddress();
    }
    static getAddressLine2() {
        return faker_1.faker.location.secondaryAddress();
    }
    static getAddress() {
        return faker_1.faker.location.streetAddress();
    }
    static getCity() {
        return faker_1.faker.location.city();
    }
    static getZipCode() {
        return faker_1.faker.location.zipCode();
    }
    static getCompanyName() {
        return faker_1.faker.company.name();
    }
    static getJobTitle() {
        return faker_1.faker.person.jobTitle();
    }
    static getRandomNumber(min, max) {
        return faker_1.faker.number.int({ min, max });
    }
}
exports.FakerUtil = FakerUtil;
