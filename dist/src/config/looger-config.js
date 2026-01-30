"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.setLoggerForScenario = setLoggerForScenario;
const winston_1 = require("winston");
const path = __importStar(require("path"));
const fs = __importStar(require("fs"));
const console_1 = require("console");
let logger = (0, winston_1.createLogger)({
    level: 'info',
    format: winston_1.format.combine(winston_1.format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }), winston_1.format.printf(({ timestamp, level, message }) => {
        return `[${timestamp}] [${level.toUpperCase()}]: ${message}`;
    })),
    transports: [new winston_1.transports.Console()]
});
let currentLogFilePath = null;
function deleteOldLogs(logsDir, safeScenarioName) {
    if (!fs.existsSync(logsDir))
        return;
    try {
        const files = fs.readdirSync(logsDir);
        for (const file of files) {
            if (file.startsWith(safeScenarioName) && file.endsWith('.log')) {
                const p = path.join(logsDir, file);
                try {
                    fs.unlinkSync(p);
                }
                catch {
                    (0, console_1.error)(`Could not delete log file: ${p}`);
                }
            }
        }
    }
    catch {
        (0, console_1.error)('Error while deleting old log files');
    }
}
function setLoggerForScenario(scenarioName) {
    const logsDir = path.resolve(process.cwd(), 'logs');
    if (!fs.existsSync(logsDir)) {
        fs.mkdirSync(logsDir, { recursive: true });
    }
    const safeScenarioName = scenarioName.replace(/[^a-zA-Z0-9-_]/g, '_');
    deleteOldLogs(logsDir, safeScenarioName);
    const timestamp = new Date().toISOString().replace(/:/g, '-');
    const logFilePath = path.join(logsDir, `${safeScenarioName}${timestamp}.log`);
    currentLogFilePath = logFilePath;
    logger.clear();
    logger.add(new winston_1.transports.Console());
    logger.add(new winston_1.transports.File({ filename: logFilePath }));
}
exports.default = logger;
