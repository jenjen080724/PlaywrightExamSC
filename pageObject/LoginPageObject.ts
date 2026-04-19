import { expect, Page } from "@playwright/test";
import { Productlocator } from "../pageLocator/Productlocator";
import { CartLocator } from "../pageLocator/CartLocator";
import { LoginPageLocator } from '../pageLocator/LoginPageLocator';



export class LoginPageObject {
        constructor (private page: Page){};
 
    async accessLoginPage() {
        await this.page.locator(LoginPageLocator.Login_Button).click();
    }

    async inputUsername(User_login:string) {
        await this.page.locator(LoginPageLocator.Username_Login).fill(User_login);
    }

    async inputPassword(Password_login:string) {
        await this.page.locator(LoginPageLocator.Password_Login).fill(Password_login);
    }

    async clickSubmittoLoginPage() {
        await this.page.locator(LoginPageLocator.Submit_Button).click();
    }
    
    async verifyLoginsucessful() {
        let loginSucessfulmessage = this.page.locator(LoginPageLocator.Login_Sucessful_Message);
        await expect(loginSucessfulmessage).toBeVisible();
    }

    async verifyLoginUnsucessful() {
        let loginUnSucessfulmessage = this.page.locator(LoginPageLocator.Login_Unsucessful_Message);
        await expect(loginUnSucessfulmessage).toBeVisible();
    }    

    async clickAccountImage() {
        await this.page.locator(LoginPageLocator.Account_image).click();
    }   
    
    async clickSignout() {
        await this.page.locator(LoginPageLocator.Sign_out).click();
    }      
 
    async verifySignoutsucessfully() {
        let Signoutmessage = this.page.locator(LoginPageLocator.Sign_out_message);
        await expect(Signoutmessage).toBeVisible();
    }        

    
}