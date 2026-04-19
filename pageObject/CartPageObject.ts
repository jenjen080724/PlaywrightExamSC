import { expect, Page } from "@playwright/test";
import { CartLocator } from "../pageLocator/CartLocator";

export class CartPageObject {
        constructor (private page: Page){};
 
    async accessCartPage() {
        await this.page.locator(CartLocator.Cart_page_button).click();
    }
        
    async verifyCartisvisible() {
        let cartPage = this.page.locator(CartLocator.Cart_Page_Header)
        await expect(cartPage).toBeVisible();
    }

    async verifyPinkThrowbackHipbagIncart() {
        let cartPinkThrowbackHipbag = this.page.locator(CartLocator.product_PinkThrowbackHipbag_Incart)
        await expect(cartPinkThrowbackHipbag).toBeVisible();
    }    

    async verifyPinkEarthenBottleIncart() {
        let cartPinkEarthenBottle = this.page.locator(CartLocator.product_PinkEarthenBottle_Incart);
        await expect(cartPinkEarthenBottle).toBeVisible();
    }    

    async verifyRedEarthenBottleIncart() {
        let cartPinkEarthenBottle = this.page.locator(CartLocator.product_RedEarthenBottle_Incart);
        await expect(cartPinkEarthenBottle).toBeVisible();
    }  


    async removeRedEarthenBottleIncart() {
        await this.page.locator(CartLocator.removeProduct_RedEarthenBottle).click();
        
        let cartRedEarthenBottleIncart = this.page.locator(CartLocator.product_RedEarthenBottle_Incart)
        await expect(cartRedEarthenBottleIncart).not.toBeVisible();
    }

    async verifyRemovalofProductmessage () {
        await this.page.waitForSelector (CartLocator.removeProduct_Message);
    }

    async closeCart () {
       await this.page.locator(CartLocator.close_Cart_Button).click();
    }

    async clickContinueShopping () {
       await this.page.locator(CartLocator.ContinueShopping).click();
    }

}