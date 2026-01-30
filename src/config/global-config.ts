import { writeAllureEnvironment } from "./allure-report-config";


async function globalSetup() {
  console.log('Writing Allure Environment Info...');
  writeAllureEnvironment();
}

export default globalSetup;
