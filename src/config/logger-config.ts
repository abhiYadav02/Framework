import { createLogger, transports, format, Logger } from 'winston';
import { attachment } from 'allure-js-commons';
import * as path from 'path';
import * as fs from 'fs';

// ================== Allure Log Buffer ================== //

/**
 * Per-test log buffer keyed by test name.
 * Using a Map instead of a single shared array makes this
 * safe for parallel test execution — each test manages its own buffer.
 */
const logBuffers = new Map<string, string[]>();

/**
 * Pushes a log entry into the buffer for the given test.
 * Called internally by the logger transport below.
 * @param testName The title of the currently running test.
 * @param level    The log level (info, warn, error).
 * @param message  The log message.
 */
export function pushLogToAllure(testName: string, level: string, message: string): void {
    if (!logBuffers.has(testName)) {
        logBuffers.set(testName, []);
    }
    logBuffers.get(testName)!.push(`[${level.toUpperCase()}] ${message}`);
}

/**
 * Flushes all buffered log entries for a test into an Allure attachment,
 * then clears the buffer. Call this in fixture teardown after `use(page)`.
 * @param testName The title of the test whose logs should be flushed.
 */
export function flushLogsToAllure(testName: string): void {
    const buffer = logBuffers.get(testName);
    if (!buffer || buffer.length === 0) return;

    attachment(
        `Execution Logs - ${testName}`,
        buffer.join('\n'),
        'text/plain'
    );

    logBuffers.delete(testName);
}

// ================== Winston Logger ================== //

/**
 * Shared Winston logger instance.
 * Transports are reconfigured per test via setLoggerForScenario().
 * The exported reference stays stable — only internal transports change.
 */
const logger: Logger = createLogger({
    level: 'info',
    format: format.combine(
        format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
        format.printf(({ timestamp, level, message }) => {
            return `[${timestamp}] [${level.toUpperCase()}]: ${message}`;
        })
    ),
    transports: [new transports.Console()],
});

// ================== Log File Management ================== //

/**
 * Deletes any existing log files for the given test name
 * to prevent accumulation of stale logs across runs.
 */
function deleteOldLogs(logsDir: string, safeTestName: string): void {
    if (!fs.existsSync(logsDir)) return;

    const files = fs.readdirSync(logsDir);
    for (const file of files) {
        if (file.startsWith(safeTestName) && file.endsWith('.log')) {
            try {
                fs.unlinkSync(path.join(logsDir, file));
            } catch (err) {
                console.error(`Failed to delete old log file: ${file}`, err);
            }
        }
    }
}

/**
 * Reconfigures the logger for a specific test scenario.
 * Creates a dedicated log file per test run with a timestamp suffix.
 * Call this at the start of each test in the page fixture.
 * @param testName The title of the test being set up.
 */
export function setLoggerForScenario(testName: string): void {
    const logsDir = path.resolve(process.cwd(), 'logs');

    if (!fs.existsSync(logsDir)) {
        fs.mkdirSync(logsDir, { recursive: true });
    }

    const safeTestName = testName.replace(/[^a-zA-Z0-9-_]/g, '_');
    deleteOldLogs(logsDir, safeTestName);

    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const logFilePath = path.join(logsDir, `${safeTestName}_${timestamp}.log`);

    logger.clear();
    logger.add(new transports.Console());
    logger.add(new transports.File({ filename: logFilePath }));
}

export default logger;
