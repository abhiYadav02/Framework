import { createLogger, transports, format, Logger } from 'winston';
import { attachment } from 'allure-js-commons';
import * as path from 'path';
import * as fs from 'fs';

let allureLogBuffer: string[] = [];

export function pushLogToAllure(level: string, message: string) {
  allureLogBuffer.push(`[${level.toUpperCase()}] ${message}`);
}

export function flushLogsToAllure(testName: string) {
  if (allureLogBuffer.length === 0) return;

  attachment(
    `Execution Logs - ${testName}`,
    allureLogBuffer.join('\n'),
    'text/plain'
  );

  allureLogBuffer = [];
}

let logger: Logger = createLogger({
  level: 'info',
  format: format.combine(
    format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
    format.printf(({ timestamp, level, message }) => {
      return `[${timestamp}] [${level.toUpperCase()}]: ${message}`;
    })
  ),
  transports: [new transports.Console()],
});

function deleteOldLogs(logsDir: string, safeTestName: string) {
  if (!fs.existsSync(logsDir)) return;

  const files = fs.readdirSync(logsDir);
  for (const file of files) {
    if (file.startsWith(safeTestName) && file.endsWith('.log')) {
      try {
        fs.unlinkSync(path.join(logsDir, file));
      } catch (err) {
        console.error(`Failed to delete old log: ${file}`, err);
      }
    }
  }
}

export function setLoggerForScenario(testName: string): void {
  const logsDir = path.resolve(process.cwd(), 'logs');

  if (!fs.existsSync(logsDir)) {
    fs.mkdirSync(logsDir, { recursive: true });
  }

  const safeTestName = testName.replace(/[^a-zA-Z0-9-_]/g, '_');
  deleteOldLogs(logsDir, safeTestName);

  const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
  const logFilePath = path.join(
    logsDir,
    `${safeTestName}_${timestamp}.log`
  );

  logger.clear();
  logger.add(new transports.Console());
  logger.add(new transports.File({ filename: logFilePath }));
}

export default logger;
