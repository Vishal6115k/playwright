import {test} from '@playwright/test'

test("shadow root elements ", async({page})=>{

    await page.goto("https://www.testmuai.com/selenium-playground/shadow-dom/")

    await page.locator("div input[placeholder='Name']").fill("venkat")
    await page.getByPlaceholder("Email").fill("abcd@gmail.com")
    //await page.getByPlaceholder("Name").nth(2).fill("venkat")

    await page.locator("shadow-signup-form input[name='username']").fill("abcd")
     await page.locator("shadow-signup-form input[name='email']").fill("abcd@gmail.com")
    await page.pause()
})