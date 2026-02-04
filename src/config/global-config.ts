import { writeAllureEnvironment } from "./allure-report-config";

/**
 * Global setup function to configure the testing environment before all tests.
 */

async function globalSetup() {
  writeAllureEnvironment();
}

export default globalSetup;
