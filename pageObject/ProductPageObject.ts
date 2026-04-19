import { expect, Page } from "@playwright/test";
import { HomePageLocator } from "../pageLocator/HomePageLocator";
import { Productlocator } from "../pageLocator/Productlocator";

export class ProductPageobject {
    constructor (private page: Page){};

    async searchProduct() {
        await this.page.locator(Productlocator.Product_Search_Bar).click();
    }

    async inputProductSearch(Product_search_keywords: string) {
        await this.page.locator(Productlocator.Product_Search_Bar).fill(Product_search_keywords) 
    }

    async clickSearchButton() {
        await this.page.locator(Productlocator.Product_Search_Button).click();
    }

    async verifyPinkproductsvisible(){
        const productWithPink = this.page.locator(Productlocator.Product_Withpink);
        const count = await productWithPink.count();

        for (let i= 0; i< count; i++) {
        await expect(productWithPink.nth(i)).toBeVisible();
        }
    }

    async clickProductSearchBar() {
        await this.page.locator(Productlocator.Product_Search_Bar).click();
    }
    
    async clickProductSearchButton() {
        await this.page.locator(Productlocator.Product_Search_Button).click();
    }

    // Add to cart

    async addPinkthrowbackhipbag() {
        await this.page.locator(Productlocator.Product_Pinkthrowbackhipbag_addcart).click();
    }

    async addPinkEarthenBottle() {
        await this.page.locator(Productlocator.Product_Pinkearthenbottle_addcart).click();
    }
    
    async addRedEarthenBottle() {
        await this.page.locator(Productlocator.Product_Redearthenbottle_addcart).click();
    }

    async verifyProductAddedMessage() {
        let addedProductMesssage = this.page.locator(Productlocator.Product_Added_Message)
        await expect(addedProductMesssage).toBeVisible();
    }

    
}