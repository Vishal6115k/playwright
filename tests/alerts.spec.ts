import {test} from '@playwright/test';

test("alerts example having ok button", async ({page})=>{
   await page.goto("https://demo.automationtesting.in/Alerts.html")
   
   await page.on("dialog", async(d)=>{
     console.log( d.message())
     d.accept()
   })

   await page.waitForTimeout(2000)
   await page.locator("//button[@class='btn btn-danger']").click()

   

})

test("alerts example having ok and cancel button", async ({page})=>{
   await page.goto("https://demo.automationtesting.in/Alerts.html")
   
   await page.getByText("Alert with OK & Cancel ").click()

   await page.on("dialog", async(da)=>{
     console.log( da.message())
     da.dismiss()
   })
  
   await page.waitForTimeout(2000)
   await page.getByText("click the button to display a confirm box ").click()
   
   let msg=await page.locator("p#demo").textContent()
   console.log(msg)
   console.log ("githubtesting")

})
test("alerts example having input and ok and cancel button", async ({page})=>{
   await page.goto("https://demo.automationtesting.in/Alerts.html")
   
   await page.getByText("Alert with Textbox ").click()

   await page.on("dialog", async(d)=>{
     d.accept("Playwright")  //It will fill value anc click ok by default   
   })
  
   await page.waitForTimeout(2000)
   await page.getByText("click the button to demonstrate the prompt box ").click()
   
   let msg=await page.locator("p#demo1").textContent()
   console.log(msg)

})