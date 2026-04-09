import { Base } from "./Base"

export class Products extends Base
{
   private readonly prodheading:string="//span[.='Products']"
   private readonly contxtmenu:string="//button[@id='react-burger-menu-btn']"
   private readonly lnklogout:string="Logout"
   private readonly prodnames:string = "div.inventory_item_name "
   private readonly sortlist:string="//select[@class='product_sort_container']"
   private readonly eleprices:string="//div[@class='inventory_item_price']"
   private readonly carticon:string="//a[@data-test='shopping-cart-link']"

   public async getHeadingVisibleStatus()
   {
     try
     {
        await this.page.waitForSelector(this.prodheading,{timeout:5000})
        return true
     }
     catch(error)
     {
        return false
     }
   }
   public async logout()
   {
      await this.page.waitForTimeout(2000)
      await this.page.locator(this.contxtmenu).click()
      await this.page.getByText(this.lnklogout).click()
   }
   public async getProductsCount()
   {
       let prods=await this.page.locator(this.prodnames).all()
       return prods.length
   }
   public async sortProducts()
   {
      await this.page.locator(this.sortlist).selectOption({value:"lohi"})
   }
   public async getProductsSortedStatus()  //will return true if products are sorted else return false
   {
     let prices=await this.page.locator(this.eleprices).all()
     let pricearr:number[]=[]
     for(let i=0;i<prices.length;i++)
     {
        let p=await prices[i].textContent()
        if(p)
        {  
           pricearr.push(parseFloat(p.trim().replace("$","")))
        }
     }
     let status=true
     for(let i=0;i<pricearr.length-1;i++)
     {
        if(pricearr[i]>pricearr[i+1])
        {
           status=false
           break
        }
     }
     return status
   }
   public async addProductToCart()
   {
      let proddetails:string[]=[]
      let n=Math.floor((Math.random()*6)+1)
      let price=await this.page.locator(`(//div[@class='inventory_item_price'])[${n}]`).textContent()
      let pname=await this.page.locator(`(//div[@class='inventory_item_name '])[${n}]`).textContent()
      await this.page.locator(`(//button[.='Add to cart'])[${n}]`).click()   ///  "(//button[.='Add to cart'])["+n+"]"
      proddetails.push(pname||"")
      proddetails.push(price||"")
      return proddetails
   }
   public async gotoCartPage()
   {
      await this.page.locator(this.carticon).click()
   }
}
