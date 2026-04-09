
import { test } from "@playwright/test";

test("drop-down testing", async({page})=>
{
    await page.goto("https://www.testmuai.com/selenium-playground/select-dropdown-demo/")
   await page.waitForTimeout(5000)
    await page.locator("#select-demo").selectOption("Wednesday")
    await page.waitForTimeout(5000)
   // await page.pause()
   // logic to print All options in the drop-down


   let days= await page.locator("#select-demo").all()
   for (let day of days)
   {
    console.log(await day.textContent())
    
   }

   await page.locator("#multi-select").selectOption(["California","New Jersey"])
   
   await page.waitForTimeout(5000)
   
})

