import { Locator, Page } from "@playwright/test";

class LocatorUtils {

    /**
     * Returns a Locator for the given selector.
     * @param page - Playwright Page instance.
     * @param selector - The selector string.
     * @returns A Playwright Locator.
     */
    public getLocator(page: Page, selector: string): Locator {
        return page.locator(selector);
    }

    /**
     * Returns a Locator using ARIA role and optional accessible name.
     * @param page - Playwright Page instance.
     * @param role - ARIA role of the element.
     * @param name - Optional accessible name of the element.
     * @returns A Playwright Locator.
     */
    public getElementByRole(page: Page, role: Parameters<Page['getByRole']>[0], name?: string): Locator {
        if (name) {
            return page.getByRole(role, { name });
        }
        return page.getByRole(role);
    }

    /**
     * Returns a Locator for an element containing the specified text.
     * @param page - Playwright Page instance.
     * @param text - The text content to locate.
     * @returns A Playwright Locator.
     */
    public getElementByText(page: Page, text: string): Locator {
        return page.getByText(text);
    }

    /**
     * Returns a Locator for an element with the specified test ID.
     * @param page - Playwright Page instance. 
     * @param testId - The test ID of the element.
     * @returns A Playwright Locator. 
     */
    public getElementByTestId(page: Page, testId: string): Locator {
        return page.getByTestId(testId);
    }

    /**
     * Returns a Locator for an element with the specified placeholder text.
     * @param page - Playwright Page instance.
     * @param placeholder - The placeholder text of the element.
     * @returns A Playwright Locator.
     */
    public getElementByPlaceholder(page: Page, placeholder: string): Locator {
        return page.getByPlaceholder(placeholder);
    }

    /**
     * Returns a Locator for an element with the specified label text.
     * @param page - Playwright Page instance.
     * @param label - The label text of the element.
     * @returns A Playwright Locator.
     */
    public getElementByLabel(page: Page, label: string): Locator {
        return page.getByLabel(label);
    }

    /**
     * Returns a Locator for an element with the specified alt text.
     * @param page - Playwright Page instance.
     * @param altText - The alt text of the element.
     * @returns A Playwright Locator.
     */
    public getElementByAltText(page: Page, altText: string): Locator {
        return page.getByAltText(altText);
    }

    /**
     * Returns a Locator for an element with the specified title attribute.
     * @param page - Playwright Page instance.
     * @param title - The title attribute of the element.
     * @returns A Playwright Locator.
     */
    public getElementByTitle(page: Page, title: string): Locator {
        return page.getByTitle(title);
    }

    /**
     * Returns a Locator for an element containing the specified text (partial match).
     * @param page - Playwright Page instance.
     * @param text - The partial text content to locate.
     * @returns A Playwright Locator.
     */
    public getElementByTextContains(page: Page, text: string): Locator {
        return page.getByText(text, { exact: false });
    }

    /**
     * Returns a Locator for a button with the specified text.
     * @param page - Playwright Page instance.
     * @param text - The text of the button.
     * @returns A Playwright Locator.
     */
    public getElemnentByButtonText(page: Page, text: string): Locator {
        return page.getByRole('button', { name: text });
    }
}

export const locatorUtils = new LocatorUtils();
