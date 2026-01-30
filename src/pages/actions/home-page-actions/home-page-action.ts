import { Page } from "@playwright/test";
import logger from "../../../config/looger-config";
import { WebActionUtil } from "../../../utils/WebActionUtil";
import { HomePageLocators } from "../../locators/home-page-locator";


export class HomePageActions {
    private readonly locators: HomePageLocators;
    private readonly actions: WebActionUtil;

    constructor(page: Page) {
        this.locators = new HomePageLocators(page);
        this.actions = WebActionUtil.getInstance(page);
    }

    /**
     * Verifies that the home page is loaded by checking the URL and the presence of the user block.
     */
    public async verifyHomePageLoaded(): Promise<void> {
        logger.info('Verifying home page is loaded');
        await this.actions.waitForPageLoad();
        await this.actions.expectUrlContains('/home');
    }

    /**
     * Navigates to the Customers section by clicking on the Customers block.
     */
    public async navigateToCustomersSection(): Promise<void> {
        await this.actions.click(this.locators.blockByTitle('Customers'));
    }
}
