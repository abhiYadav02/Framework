"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ConfigUtil = void 0;
class ConfigUtil {
    getEnvVar(key, defaultValue) {
        const value = process.env[key];
        if (!value) {
            if (defaultValue !== undefined) {
                return defaultValue;
            }
            throw new Error(`Environment variable '${key}' is not defined`);
        }
        return value;
    }
}
exports.ConfigUtil = ConfigUtil;
