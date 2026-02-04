import { Page } from "@playwright/test";
import { WebActionUtil } from "../../utils/WebActionUtil";
import { CommonPageLocator } from "../locators/common-page-locator";

export class CommonPageAction {
    private actions: WebActionUtil;
    private locators: CommonPageLocator;

    constructor(page: Page) {
        this.actions = WebActionUtil.getInstance();
        this.locators = new CommonPageLocator(page);
      }

      /**
       * Clicks an element identified by its title.
       * @param title The title of the element to click.
       */
      public async clickElementByTitle(title: string): Promise<void> {
        const locator = this.locators.titleLocator(title);
        await this.actions.click(locator);
      }

      /**
       * Clicks an element that contains the specified text.
       * @param text The text contained in the element to click.
       */
      public async clickElementByContainsText(text: string): Promise<void> {
        const locator = this.locators.containsTextLocator(text);
        await this.actions.click(locator);
      }

      /**
       * Clicks an element identified by its exact text.
       * @param divText The exact text of the element to click.
       */
      public async clickElementByDivText(text: string): Promise<void> {
        const locator = this.locators.divTextLocator(text);
        await this.actions.click(locator);
      }

      /**
       * Clicks a button identified by its text.
       * @param buttonText The text of the button to click.
       */
      public async clickButtonByText(buttonText: string): Promise<void> {
        const locator = this.locators.buttonLocator(buttonText);
        await this.actions.click(locator);
      }

      /**
       * Clicks a span element identified by its text.
       * @param spanText The text of the span to click.
       */
      public async clickSpanByText(spanText: string): Promise<void> {
        const locator = this.locators.spanTextLocator(spanText);
        await this.actions.click(locator);
      }
}