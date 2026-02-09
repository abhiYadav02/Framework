import fs from 'fs';
import path from 'path';
import { CustomerData } from './customer.data';

export class CustomerJsonStore {

    /**
     * Gets the file path for the JSON file that stores created customer data.
     * @returns The file path as a string.
     */
    private static getFilePath(): string {
        return path.join(process.cwd(), 'src', 'test-data', 'created-customers.json');
    }

    /**
     * Saves the provided customer data to a JSON file. If the file or directory does not exist, it will be created.
     * @param customer The customer data to save, which should conform to the CustomerData interface.
     */
    static save(customer: CustomerData): void {
        const filePath = this.getFilePath();
        const dir = path.dirname(filePath);
        if (!fs.existsSync(dir)) {
            fs.mkdirSync(dir, { recursive: true });
        }
        const fileContent = fs.existsSync(filePath) ? fs.readFileSync(filePath, 'utf-8').trim() : '';
        const existing: CustomerData[] = fileContent ? JSON.parse(fileContent) : [];
        existing.push(customer);
        fs.writeFileSync(filePath, JSON.stringify(existing, null, 2));
    }

    /**
     * Retrieves the most recently added customer from the JSON file. If the file is empty or does not contain any customers, an error will be thrown.
     * @returns The most recently added customer data.
     */
    static getLatestCustomer(): CustomerData {
        const filePath = this.getFilePath();
        const fileContent = fs.readFileSync(filePath, 'utf-8').trim();
        if (!fileContent) {
            throw new Error('Customer data file is empty');
        }
        const customers: CustomerData[] = JSON.parse(fileContent);
        if (customers.length === 0) {
            throw new Error('No customers found in JSON file');
        }
        return customers[customers.length - 1];
    }
}
