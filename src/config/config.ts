/**
 * Utility class for configuration management.
 * Provides methods to access environment variables.
 */
export class ConfigUtil {
  static getEnvVar(key: string, defaultValue?: string): string {
    const value = process.env[key];
    if (!value) {
      if (defaultValue !== undefined) return defaultValue;
      throw new Error(`Environment variable '${key}' is not defined`);
    }
    return value;
  }
}
