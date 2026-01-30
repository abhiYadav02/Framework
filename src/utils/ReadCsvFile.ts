import fs from 'fs';
import { parse } from 'csv-parse/sync';

export interface CsvRecord {
    [key: string]: string;
}

export function readCSV(filePath: string): CsvRecord[] {
    const file: Buffer = fs.readFileSync(filePath);

    const records: CsvRecord[] = parse(file, {
        columns: true,
        skip_empty_lines: true,
    });

    return records;
}
