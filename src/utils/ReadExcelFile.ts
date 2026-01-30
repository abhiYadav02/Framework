import path from 'path';
import * as xlsx from 'xlsx';

export type ExcelRow = Record<string, any>;

/**
 * Read the data from an Excel file.
 * @param filePath The path to the Excel file.
 * @param sheetName The name of the sheet to read.
 * @returns A promise that resolves to an array of data from the specified sheet.
 */
export async function readExcelFile(
    filePath: string,
    sheetName: string
): Promise<ExcelRow[]> {

    const resolvedPath = path.resolve(filePath);

    const workbook = xlsx.readFile(resolvedPath);
    const worksheet = workbook.Sheets[sheetName];

    if (!worksheet) {
        throw new Error(`Sheet "${sheetName}" not found in ${filePath}`);
    }

    const data: ExcelRow[] = xlsx.utils.sheet_to_json(worksheet);

    return data;
}
