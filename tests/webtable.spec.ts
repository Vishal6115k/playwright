import {test} from "@playwright/test"

test("read data from webtable", async({page})=>{

   await page.goto("https://www.chittorgarh.com/") 
   await page.waitForTimeout(5000)
   await page.evaluate(()=>{
        window.scrollTo(0,1500)
       })
   await page.waitForTimeout(5000)

   let heading=await page.locator("(//table[@class='table my-0 striped table-hover align-middle'])[2]/thead/tr/th").allTextContents()
   console.log(heading)
   
   let rows=await page.locator("(//table[@class='table my-0 striped table-hover align-middle'])[2]/tbody/tr").all()
   let str
   for(let r=1;r<=rows.length;r++)
   {
     let cname=await page.locator("(//table[@class='table my-0 striped table-hover align-middle'])[2]/tbody/tr["+r+"]/td[1]").textContent()
     if(cname?.includes("Adani Enterprises"))
     {
        let cols=await page.locator("(//table[@class='table my-0 striped table-hover align-middle'])[2]/tbody/tr["+r+"]/td").all()
        for(let c=1;c<=cols.length;c++)
        {
            str= await page.locator("(//table[@class='table my-0 striped table-hover align-middle'])[2]/tbody/tr["+r+"]/td["+c+"]").textContent()
            console.log(str)
        }
      break  
     }
    
   }
   await page.pause()
})