import path from 'path';
import * as xlsx from 'xlsx';

/**
 * Reads data from an Excel file and returns it as an array of objects.
 * @param filePath The path to the Excel file.
 * @param sheetName The name of the sheet to read data from.
 * @returns A promise that resolves to an array of objects representing the rows in the sheet.
 */
export async function readExcelFile(
  filePath: string,
  sheetName: string
): Promise<Record<string, any>[]> {

  const resolvedPath = path.resolve(filePath);
  const workbook = xlsx.readFile(resolvedPath);
  const worksheet = workbook.Sheets[sheetName];

  if (!worksheet) {
    throw new Error(`Sheet "${sheetName}" not found in ${filePath}`);
  }

  return xlsx.utils.sheet_to_json(worksheet, {
    defval: "",
    raw: false
  });
}
