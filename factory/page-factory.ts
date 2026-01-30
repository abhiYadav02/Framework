import { Page } from '@playwright/test';
import { LoginPageAction } from '../src/pages/actions/login-page-actions/login-page-actions';
import { HomePageActions } from '../src/pages/actions/home-page-actions/home-page-action';


/**
 * PageFactory class to manage and provide access to different page actions.
 */
export class PageFactory {
    private page: Page;

    private _loginPage?: LoginPageAction;
    private _homePage?: HomePageActions;

    constructor(page: Page) {
        this.page = page;
    }

    /**
     * Get the LoginPageAction instance.
     */
    public get loginPage(): LoginPageAction {
        if (!this._loginPage) {
            this._loginPage = new LoginPageAction(this.page);
        }
        return this._loginPage;
    }

    /**
     * Get the HomePageActions instance.
     */
    public get homePage(): HomePageActions {
        if (!this._homePage) {
            this._homePage = new HomePageActions(this.page);
        }
        return this._homePage;
    }
}
