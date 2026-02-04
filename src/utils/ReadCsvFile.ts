import fs from 'fs';
import { parse } from 'csv-parse/sync';

/**
 * Represents a record in a CSV file, where each key is a column header and the value is the corresponding cell data.
 */
export interface CsvRecord {
    [key: string]: string;
}

/**
 * Reads a CSV file and returns its contents as an array of records.
 * @param filePath The path to the CSV file.
 * @returns An array of records from the CSV file.
 */
export function readCSV(filePath: string): CsvRecord[] {
    const file: Buffer = fs.readFileSync(filePath);
    const records: CsvRecord[] = parse(file, {
        columns: true,
        skip_empty_lines: true,
    });
    return records;
}
