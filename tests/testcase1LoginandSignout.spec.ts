import { chromium, expect, test } from '@playwright/test';
import { HomePageObject } from '../pageObject/HomePageObject';
import { LoginPageObject } from '../pageObject/LoginPageObject';


test('Login and Signout', async ({ page }) => {

  let Valid_Username_Login ="admin";
  let Valid_Password_Login = "gatling";
  let Invalid_Username_Login = "user";
  let Invalid_Password_Login ="123";
 
  let homePageObject = new HomePageObject (page);
  let loginPageObject = new LoginPageObject(page);

  await homePageObject.openHomePage();
  await homePageObject.verifyHomepageisVisible();
  await loginPageObject.accessLoginPage();
  await loginPageObject.inputUsername(Invalid_Username_Login);
  await loginPageObject.inputPassword(Invalid_Password_Login);
  await loginPageObject.clickSubmittoLoginPage();
  await loginPageObject.verifyLoginUnsucessful();
  await loginPageObject.inputUsername(Valid_Username_Login);
  await loginPageObject.inputPassword(Valid_Password_Login);
  await loginPageObject.clickSubmittoLoginPage();
  await loginPageObject.verifyLoginsucessful;
  await loginPageObject.clickAccountImage();
  await loginPageObject.clickSignout();
  await loginPageObject.verifySignoutsucessfully();

})