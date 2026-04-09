import { test } from "@playwright/test";

test("OrangeHRM Navigation", async({page})=>
{
    
   // await page.pause()
    await page.goto("https://www.orangehrm.com/")
    await page.locator("(//button[@class='nav-link contact-btn-nav'])[3]").click()
  //  await page.pause()
    await page.getByPlaceholder("Full Name*").fill("vishal")
    await page.getByPlaceholder("Work Email*").fill("vishal@gmail.com")
    await page.getByPlaceholder("Phone Number*").fill("8331816115")
    await page.locator("//select[@id='Form_getForm_Country']").selectOption({value:'India'})
    await page.getByPlaceholder("Company Name").fill("test")
    await page.getByPlaceholder("Job Title*").fill("QAE")
    await page.getByPlaceholder("Your Message*").fill("Testing")
    await page.getByRole("presentation").click()
    await page.locator("//input[@id='Form_getForm_action_submitForm']").click()
   

    
   
})


