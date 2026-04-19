import { Page } from "@playwright/test";

export class CartLocator {
   static Cart_page_button = "//div[@class='hidden sm:ml-6 sm:flex sm:items-center']//button[@class='relative']";
   
   static Cart_Page_Header = "//h2[text()='Shopping cart']";

   static product_PinkThrowbackHipbag_Incart="//a[text()='Pink Throwback Hip Bag']";

   static product_PinkEarthenBottle_Incart = "//a[text()='Pink Earthen Bottle']";

   static product_RedEarthenBottle_Incart ="//a[text()='Red Earthen Bottle']";
   
   static removeProduct_PinkEarthenBottle = "//a[text()='Pink Earthen Bottle']/ancestor::div[@class='ml-4 flex flex-1 flex-col']/div[2]//button[text()='Remove']";
   
   static removeProduct_RedEarthenBottle ="//a[text()='Red Earthen Bottle']/ancestor::div[@class='ml-4 flex flex-1 flex-col']/div[2]//button[text()='Remove']";
   
   static removeProduct_Message = "//div[text()='Added to Cart']"; //in temporary

   static close_Cart_Button ="//span[text()='Close panel']/preceding-sibling::span";

   static ContinueShopping = "//button[text()='Continue Shopping']";
}