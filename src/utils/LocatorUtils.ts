import { Locator, Page } from '@playwright/test';

/**
 * LocatorUtils — thin wrappers around Playwright's built-in locator APIs.
 *
 * PREFERRED locator priority (most resilient to UI changes):
 *   1. getByRole       — semantic, accessibility-based
 *   2. getByLabel      — form inputs
 *   3. getByPlaceholder — inputs with placeholder text
 *   4. getByTestId     — when data-testid attributes are available
 *   5. getByText       — visible text content
 *   6. getByTitle      — title attribute
 *   7. getByAltText    — images
 *   8. getLocator      — raw XPath/CSS (last resort — brittle)
 *
 * Avoid getLocator with raw XPath unless no Playwright-native locator works.
 */
class LocatorUtils {

    /**
     * Returns a raw selector-based locator (XPath or CSS).
     * Use only when Playwright-native locators cannot target the element.
     * Prefer getByRole / getByLabel / getByTestId over this.
     * @param page Playwright Page instance.
     * @param selector XPath or CSS selector string.
     */
    public getLocator(page: Page, selector: string): Locator {
        return page.locator(selector);
    }

    /**
     * Returns a locator using ARIA role and optional accessible name.
     * This is the most resilient locator — prefer it over text or XPath.
     * @param page Playwright Page instance.
     * @param role ARIA role (e.g. 'button', 'link', 'checkbox').
     * @param name Optional accessible name to narrow the match.
     */
    public getElementByRole(
        page: Page,
        role: Parameters<Page['getByRole']>[0],
        name?: string
    ): Locator {
        return name
            ? page.getByRole(role, { name })
            : page.getByRole(role);
    }

    /**
     * Returns a locator for an element with exact matching text content.
     * @param page Playwright Page instance.
     * @param text The exact text content to locate.
     */
    public getElementByText(page: Page, text: string): Locator {
        return page.getByText(text, { exact: true });
    }

    /**
     * Returns a locator for an element containing partial text (substring match).
     * @param page Playwright Page instance.
     * @param text The partial text content to locate.
     */
    public getElementByTextContains(page: Page, text: string): Locator {
        return page.getByText(text, { exact: false });
    }

    /**
     * Returns a locator for an element with the specified data-testid attribute.
     * Requires the app to use data-testid attributes — most stable long-term.
     * @param page Playwright Page instance.
     * @param testId The data-testid value.
     */
    public getElementByTestId(page: Page, testId: string): Locator {
        return page.getByTestId(testId);
    }

    /**
     * Returns a locator for an input associated with the given label text.
     * @param page  Playwright Page instance.
     * @param label The label text associated with the input.
     */
    public getElementByLabel(page: Page, label: string): Locator {
        return page.getByLabel(label);
    }

    /**
     * Returns a locator for an input with the given placeholder text.
     * @param page Playwright Page instance.
     * @param placeholder The placeholder text of the input.
     */
    public getElementByPlaceholder(page: Page, placeholder: string): Locator {
        return page.getByPlaceholder(placeholder);
    }

    /**
     * Returns a locator for an image with the given alt text.
     * @param page Playwright Page instance.
     * @param altText The alt attribute value of the image.
     */
    public getElementByAltText(page: Page, altText: string): Locator {
        return page.getByAltText(altText);
    }

    /**
     * Returns a locator for an element with the given title attribute.
     * @param page Playwright Page instance.
     * @param title The title attribute value.
     */
    public getElementByTitle(page: Page, title: string): Locator {
        return page.getByTitle(title);
    }
}

export const locatorUtils = new LocatorUtils();
