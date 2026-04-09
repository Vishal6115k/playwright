import {Page,test,expect} from "@playwright/test"
import {Products} from "../ProductsPage1"
import { CartPage } from "../CartPage1"
import {Login} from "../LoginPage1"


let login:Login
let products:Products
let cart:CartPage

test.beforeEach(async({page})=>{

   login=new Login(page)
   products=new Products(page)
   cart=new CartPage(page)
   await login.openurl()
})
test.skip("verify with valid login credentials",async ()=>{
  
   await login.login("standard_user","secret_sauce")
   let status=await products.getHeadingVisibleStatus()
   if(status===true)
   {
      console.log("Passed  :  Login is success for valid credentials")
      await products.logout()
   }
   else
   {
     console.log("Failed  :  Login is Failed  for valid credentials")
   }
})
test.skip("verify with Invalid login credentials",async ()=>{

   await login.login("standard_user","kfsdf")
   let msg:string=await login.readErrorMsg()
   if(msg.includes("Username and password do not match any user in this service"))
   {
      console.log("Passed  : Login is failed for invalid credentials")      
   }
   else
   {
     console.log("Failed :  the expected error is not displayed for invalid login")
   }
})
test.skip("Veirfy the no of products in the Products Page", async ()=>{
     await login.login("standard_user","secret_sauce")
     let status=await products.getHeadingVisibleStatus()
     if(status===true)
     {
        let count=await products.getProductsCount()
        if(count==6)
            console.log("Passed : No of products in products page are 6 as expected")
        else
            console.log("Failed : No of products in products page are not as expected count")
     }
})
test.skip("Verify the products are sorted based on selection",async()=>{
     await login.login("standard_user","secret_sauce")
      let status=await products.getHeadingVisibleStatus()
      if(status===true)
      {
       await products.sortProducts()
       let flag=await products.getProductsSortedStatus()
       if(flag==true)
         console.log("Passed  :  products are in sorted order")
       else
         console.log("Failed  :  Products are not in sorting order")
      }
}) 
test.skip("validate the product name and price in cart is same product added", async()=>{
      await login.login("standard_user","secret_sauce")
      let status=await products.getHeadingVisibleStatus()
      if(status===true)
      {
        let arr1=await products.addProductToCart()
        await products.gotoCartPage()
        let arr2=await cart.getProductDetails()
        if(arr1[0]==arr2[0] && arr1[1]==arr2[1])
           console.log("Passed  : product name added in cart page is as expected")
         else
           console.log("Failed  :  productname or price mismatch in cart page")
      }
})
test("verify to remove product from cart", async()=>{
   await login.login("standard_user","secret_sauce")
   await products.addProductToCart()
   
   let count = await cart.removeproduct()
  if (count===0)
  {
   console.log("passed: product removed successfully")
  }
  else{
   console.log("Failed: Product not removed")
  }
   

})
test("Verify to checkout the product",async({page})=>{
   await login.login("standard_user","secret_sauce")
   await products.addProductToCart()
   await products.gotoCartPage()
   await cart.checkout()
   //await page.waitForTimeout(10000)
 if  (await page.getByPlaceholder("First Name").isVisible())
 {
   console.log("We are in checkout page")
 }
 else{
   console.log("Test failed")
 }
})
