import { expect, test } from '@playwright/test';
import { HomePageObject } from '../pageObject/HomePageObject';
import { CartPageObject } from '../pageObject/CartPageObject';
import { ProductPageobject } from '../pageObject/ProductPageObject'; 
import { LoginPageObject } from '../pageObject/LoginPageObject';



test('Search Products and verify cart after login', async ({ page }) => {
 
  let Valid_Username_Login ="admin";
  let Valid_Password_Login = "gatling";
  let Product_search_keywords = "Pink";
  
  let homePageObject = new HomePageObject (page);
  let productPageObject = new ProductPageobject (page);
  let cartPageObject = new CartPageObject (page);
  let loginPageObject = new LoginPageObject(page);

  await homePageObject.openHomePage ();
  await homePageObject.verifyHomepageisVisible ();
  await productPageObject.clickProductSearchBar();
  await productPageObject.inputProductSearch (Product_search_keywords);
  await productPageObject.clickProductSearchButton();
  await productPageObject.verifyPinkproductsvisible();
  await productPageObject.addPinkEarthenBottle();
  await productPageObject.verifyProductAddedMessage();
  await productPageObject.addPinkthrowbackhipbag();
  await productPageObject.verifyProductAddedMessage();
  await cartPageObject.accessCartPage();
  await cartPageObject.verifyPinkEarthenBottleIncart();
  await cartPageObject.verifyPinkThrowbackHipbagIncart();
  await cartPageObject.closeCart();
  await loginPageObject.accessLoginPage();
  await loginPageObject.inputUsername(Valid_Username_Login);
  await loginPageObject.inputPassword(Valid_Password_Login);
  await loginPageObject.clickSubmittoLoginPage();
  await loginPageObject.verifyLoginsucessful();
  await cartPageObject.accessCartPage();
  await cartPageObject.verifyPinkEarthenBottleIncart();
  await cartPageObject.verifyPinkThrowbackHipbagIncart();
  await cartPageObject.clickContinueShopping();
});
