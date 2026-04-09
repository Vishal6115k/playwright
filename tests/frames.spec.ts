import {test} from '@playwright/test';

test("single frame example", async ({page})=>{
  await page.goto("https://demo.automationtesting.in/Frames.html")

  const sf=await page.frameLocator("#singleframe")
  await sf.locator("//input[@type='text']").fill("hello")
  await page.pause()

})

test.skip("multiple frame example", async ({page})=>{
  await page.goto("https://demo.automationtesting.in/Frames.html")


  await page.getByText("Iframe with in an Iframe").click()
 
  let mf=await page.frameLocator("iframe[src='MultipleFrames.html']")

  let sf=await mf.frameLocator("iframe[src='SingleFrame.html']")
  await sf.locator("//input").fill("hello")

  await page.pause()
  

})