import { Page } from "@playwright/test";
export class Productlocator {
   static Product_Pinkthrowbackhipbag = "//h3[text()='Pink Throwback Hip Bag']/parent::div";
   
   static Product_Pinkearthenbottle ="//h3[text()='Pink Earthen Bottle']/parent::div";

   static Product_Pinkstuffsatchel ="//h3[text()='Pink Stuff Satchel']";

   static Product_PinkgatlingTshirt = "//h3[text()='Pink Gatling T-shirt']";

   static Product_Pinkthrowbackhipbag_addcart = "//h3[text()='Pink Throwback Hip Bag']/preceding-sibling::div/following-sibling::div//span[text()='Add to Cart']";

   static Product_WhitegatlingtShirt_addcart = "//h3[text()='White Gatling T-Shirt']/parent::div//span[text()='Add to Cart']";

   static Product_Pinkearthenbottle_addcart = "//h3[text()='Pink Earthen Bottle']/parent::div//span[text()='Add to Cart']";

   static Product_Redearthenbottle_addcart = "//h3[text()='Red Earthen Bottle']/parent::div//span[text()='Add to Cart']";

   static Product_Search_Bar = "//div[@class='hidden sm:ml-6 sm:flex sm:items-center']/form/input[@placeholder='Search products...']";
  
   static Product_Search_Button = "//div[@class='hidden sm:ml-6 sm:flex sm:items-center']//button[@class='p-2 focus:outline-none']";

   static Product_Added_Message = "//div[text()='Added to Cart']";
   
   static Product_Withpink = "//div[@id='products-section']//h3[contains(.,'Pink')]";
}