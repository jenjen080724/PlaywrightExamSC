import { expect, test } from '@playwright/test';
import { HomePageObject } from '../pageObject/HomePageObject';
import { CartPageObject } from '../pageObject/CartPageObject';
import { ProductPageobject } from '../pageObject/ProductPageObject';
import { LoginPageObject } from '../pageObject/LoginPageObject';



test('Add Item to cart, remove product and verify cart', async ({ page }) => {

  let homePageObject = new HomePageObject (page);
  let cartPageObject = new CartPageObject (page);
  let productPageObject = new ProductPageobject(page);

  await homePageObject.openHomePage ();
  await homePageObject.verifyHomepageisVisible ();
  await productPageObject.addPinkthrowbackhipbag();
  await productPageObject.verifyProductAddedMessage();
  await productPageObject.addRedEarthenBottle();
  await productPageObject.verifyProductAddedMessage();
  await cartPageObject.accessCartPage();
  await cartPageObject.verifyCartisvisible();
  await cartPageObject.verifyRedEarthenBottleIncart();
  await cartPageObject.removeRedEarthenBottleIncart();
  await cartPageObject.verifyRemovalofProductmessage();

});
