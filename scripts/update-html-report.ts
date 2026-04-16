import dotenv from 'dotenv';
import path from 'path';
import { ConfigUtil } from '../src/config/config';
import { writeEnvironmentInfoToHtml } from '../src/config/report-config';

const envName = ConfigUtil.getEnvVar('ENV');

dotenv.config({
  path: path.resolve(process.cwd(), `src/config/env/${envName}.env`),
});

writeEnvironmentInfoToHtml();
