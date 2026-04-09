import { test } from "@playwright/test";

test("FileuploadTesting", async({page})=>
{
    await page.goto("https://practice-automation.com/file-upload/")
    await page.waitForTimeout(3000)
   
     page.once("filechooser", async(file)=>{
    await file.setFiles("C:\\Users\\vishal\\Desktop\\Personal\\Documents\\VISHAL KAKU-Sr. QA Engineer.docx")
  })
 
  await page.locator("input#file-upload").click()
  await page.pause()
   await   page.locator("input#upload-btn").click()
    
   
   
})
