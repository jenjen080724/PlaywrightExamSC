import { expect, Page } from "@playwright/test";
import { HomePageLocator } from "../pageLocator/HomePageLocator";


export class HomePageObject {
    constructor (private page: Page){};

    async openHomePage() {
        await this.page.goto("https://ecomm.gatling.io/");
    }

    async verifyHomepageisVisible() {
         let homePage = this.page.locator(HomePageLocator.HOME_PAGE_HEADER);
         await expect(homePage).toBeVisible();
    }
  
}