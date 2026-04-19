import { Page } from "@playwright/test";
export class LoginPageLocator {

    static Login_Button = "//span[text()='Login']";

    static Submit_Button = "//span[text()='Submit']";
    
    static Login_Sucessful_Message = "//div[text()='Hello, admin']";
    
    static Username_Login ="//input[@id='username']";

    static Password_Login = "//input[@id='password']";

    static Login_Unsucessful_Message ="//div[text()='Wrong username or password']";

    static Account_image ="//img[@class='h-8 w-8 rounded-full']";

    static Sign_out ="//div[text()='Sign out']";

    static Sign_out_message ="//section[@class= 'Toastify']/div/div[contains(.,'now logged out')]";

}