import dotenv from 'dotenv';
import path from 'path';
import { writeEnviromentInfoToHtml } from '../src/config/report-config';
import { ConfigUtil } from '../src/config/config';

const envName = ConfigUtil.getEnvVar('ENV');

dotenv.config({
  path: path.resolve(process.cwd(), `src/config/env/${envName}.env`),
});

writeEnviromentInfoToHtml();