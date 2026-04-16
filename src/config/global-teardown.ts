import { writeEnvironmentInfoToHtml } from "./report-config";


async function globalTeardown() {
    writeEnvironmentInfoToHtml();
}

export default globalTeardown;
