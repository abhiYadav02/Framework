"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.readCSV = readCSV;
const fs_1 = __importDefault(require("fs"));
const sync_1 = require("csv-parse/sync");
function readCSV(filePath) {
    const file = fs_1.default.readFileSync(filePath);
    const records = (0, sync_1.parse)(file, {
        columns: true,
        skip_empty_lines: true,
    });
    return records;
}
