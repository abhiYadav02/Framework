import { writeEnviromentInfoToHtml } from "./report-config";

async function globalTeardown() {
    writeEnviromentInfoToHtml();
}

export default globalTeardown;
