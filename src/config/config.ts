import dotenv from 'dotenv';
import path from 'path';

export class ConfigUtil {

  private static initialized = false;

  /**
   * Initializes the configuration by loading environment variables from the appropriate .env file.
   * @returns void
   */
  static init(): void {
    if (this.initialized) return;
    const env = process.env.ENV || 'stage';
    const envPath = path.resolve(process.cwd(), `src/config/env/${env}.env`);
    dotenv.config({ path: envPath });
    this.initialized = true;
    console.log(`Loaded environment config: ${env}`);
  }

  /**
   * Retrieves the value of an environment variable.
   * @param key The environment variable key.
   * @param defaultValue An optional default value if the environment variable is not set.
   * @returns The value of the environment variable or the default value.
   * @throws Error if the environment variable is not set and no default value is provided.
   */
  static getEnvVar(key: string, defaultValue?: string): string {
    const value = process.env[key];
    if (!value) {
      if (defaultValue !== undefined) return defaultValue;
      throw new Error(`Missing environment variable: ${key}`);
    }
    return value;
  }
}
