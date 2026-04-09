import { test } from "@playwright/test";

test("MakeMyTrip drop-down testing", async({page})=>
{
    await page.goto("https://www.makemytrip.global/?cc=am")
    await page.waitForTimeout(3000)

   if( (await page.locator("//span[@data-cy='closeModal']").all()).length>0)
    await page.locator("//span[@data-cy='closeModal']").click()

//click on element and select any option from drop-down
   await page.locator("//input[@data-cy='fromCity']").click()
   await page.getByText("San Francisco, United States").click()
    await page.waitForTimeout(3000)

//click on element and select option based on search drop-down suggestions
await page.locator("//input[@data-cy='toCity']").click()
await page.getByPlaceholder("To").fill("charlotte")
await page.waitForTimeout(3000)
await page.keyboard.press("ArrowDown")
await page.keyboard.press("Enter")
//await page.locator("//label[@for='departure']").click()
let month = await page.locator("(//div[@class='DayPicker-Caption'])[1]").textContent()

while(!month?.match("August 2026"))
{
await page.locator("//span[@role='button'][2]").click()
await page.waitForTimeout(1000)
month = await page.locator("(//div[@class='DayPicker-Caption'])[1]").textContent()
console.log(await month)
}
await page.getByText("29").nth(0).click()
console.log("STEP 1: Date clicked")
await page.waitForTimeout(3000)
console.log("STEP 2: About to click search")
await page.locator("//a[contains(@class,'widgetSearchBtn')]").click();
console.log("STEP 3: Search clicked, waiting for results");
//await page.waitForLoadState("networkidle")
let airline = await page.$$("//span[@class='airlineName']")
let price = await page.$$("//div[@data-test='component-fare']")

for (let i = 0; i < airline.length; i++)
{
    console.log(await airline[i].textContent())
    console.log(await price[i].textContent())
}



 await 
await page.pause()
    })