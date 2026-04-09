import { test } from "@playwright/test";

/*test("Flipkart", async({page})=>
{
    
    await page.goto("https://www.flipkart.com/")
    await page.getByTitle("Search for Products, Brands and More").nth(1).fill("Mobiles")
    await page.getByTitle("Search for Products, Brands and More").nth(1).press("Enter")
    await page.waitForTimeout(5000)
    let model = await page.$$("//div[@class='RG5Slk']")
    let price = await page.$$("//div[@class='hZ3P6w DeU9vF']")

    for (let i = 0;i<model.length;i++)
    {
console.log(await model[i].textContent())
console.log(await price[i].textContent())
    }

})*/

test('Example test',
async ({ page, browser }) => {

  console.log(browser);

  await page.goto('https://example.com');

});