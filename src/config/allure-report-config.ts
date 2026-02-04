import fs from 'fs';
import path from 'path';

/**
 * Writes environment properties to the Allure results directory.
 */
export function writeAllureEnvironment() {
  const resultsDir = path.join(process.cwd(), 'allure-results');

  if (!fs.existsSync(resultsDir)) {
    fs.mkdirSync(resultsDir, { recursive: true });
  }

  const envData = `
ENV=${process.env.ENV}
BASE_URL=${process.env.BASE_URL}
BROWSER=${process.env.BROWSERS}
HEADLESS=${process.env.HEADLESS}
Execution_Time = ${new Date().toISOString()}
OS=${process.platform}
NODE_VERSION=${process.version}
`;

  fs.writeFileSync(
    path.join(resultsDir, 'environment.properties'),
    envData.trim()
  );
}
