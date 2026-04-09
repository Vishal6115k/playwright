import {test} from '@playwright/test';

test("alerts example having ok button", async ({page})=>{
   await page.goto("https://opensource-demo.orangehrmlive.com/")
    await page.waitForTimeout(5000)
    await page.getByPlaceholder("Username").fill("Admin")
    await page.getByPlaceholder("Password").fill("admin123")
    await page.waitForTimeout(5000)
    await page.getByText(" Login ").nth(1).click()
    await page.waitForTimeout(5000)
})
