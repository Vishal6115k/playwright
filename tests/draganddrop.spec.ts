import { test } from "@playwright/test";

test("OrangeHRM Navigation", async({page})=>
{
    
   await page.goto("https://jqueryui.com/droppable/")
    let f=await page.frameLocator("iframe.demo-frame")  //get reference of the frame
    await f.locator("#draggable").dragTo(f.locator("#droppable"))  //in the frame locate element and drag
    await page.pause()
   
   
})
