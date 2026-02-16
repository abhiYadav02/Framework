import { Page } from "@playwright/test";
import { WebActionUtil } from "./WebActionUtil";

/**
 * Initializes the framework by setting up necessary utilities and configurations.
 * @param page The Playwright Page object to be used across the framework.
 */
export function initializeFramework(page: Page) {
  const actions = WebActionUtil.getInstance();
  actions.init(page);
}
