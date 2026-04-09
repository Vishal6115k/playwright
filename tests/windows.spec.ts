import {test,Page} from '@playwright/test';
import { table } from 'node:console';

test.skip("handle tabbed window", async ({page})=>{

    await page.goto("https://demo.automationtesting.in/Windows.html")

   const [p2]=await Promise.all([
      page.waitForEvent("popup"),  //dialog is for alert , popup is for new tab or window
      page.locator("(//button[@class='btn btn-info'])[1]").click()
    ])
    
    await p2.getByText("Downloads").click()
    await page.waitForTimeout(2000)
    let msg=await p2.locator("(//h2)[1]").textContent()
    console.log(msg)

    await page.bringToFront()
    await page.getByText("Open New Seperate Windows").click()
    msg=await page.locator("//p[starts-with(.,'click the button')]").textContent()
    console.log(msg)
    await page.waitForTimeout(5000)
})
test.skip("handle new window", async ({page})=>{

    await page.goto("https://demo.automationtesting.in/Windows.html")

    await page.getByText("Open New Seperate Windows").click()

   const [p2]=await Promise.all([
      page.waitForEvent("popup"),  //dialog is for alert , popup is for new tab or window
      page.locator("(//button[@class='btn btn-primary'])[1]").click()
    ])
    
    await p2.getByText("Downloads").click()
    await page.waitForTimeout(2000)
    let msg=await p2.locator("(//h2)[1]").textContent()
    console.log(msg)

    await page.bringToFront()
    await page.getByText("Open New Seperate Windows").click()
    msg=await page.locator("//p[starts-with(.,'click the button')]").textContent()
    console.log(msg)
    await page.waitForTimeout(5000)
})
test.skip("handle multiple window or tabs", async ({page,context})=>{

    await page.goto("https://demo.automationtesting.in/Windows.html")

    await page.getByText("Open Seperate Multiple Windows").click()

    await page.locator("(//button[@class='btn btn-info'])[2]").click()
    await page.waitForTimeout(5000)
    let p:Page[]= context.pages()
    console.log(p.length)
    console.log(p[0].url())
    console.log(p[1].url()) 
    console.log(p[2].url())
   
})
test("handle multiple window or tabs approach2", async ({page})=>{

    await page.goto("https://demo.automationtesting.in/Windows.html")

    await page.getByText("Open Seperate Multiple Windows").click()

    const pages:Page[]=[]

    page.once("popup", async (p)=>{
        await p.waitForLoadState()
         pages.push(p)

    })
    await page.locator("(//button[@class='btn btn-info'])[2]").click()
    await page.waitForTimeout(3000)
    console.log(pages.length)
    console.log(pages[0].url())
    console.log(pages[1].url())

    


    
   
})