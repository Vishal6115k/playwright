import { Base } from "./Base"
export class CartPage extends Base
{

    private readonly prodname:string="//div[@class='inventory_item_name']"
    private readonly prodprice:string="//div[@class='inventory_item_price']"
    private readonly removecart:string="Remove"
    private readonly gotocart:string="button#checkout"

    public async getProductDetails()
    {
       let proddetails:string[]=[]
       let pname=await this.page.locator(this.prodname).textContent()
       let pprice=await this.page.locator(this.prodprice).textContent()
       proddetails.push(pname||"")
       proddetails.push(pprice||"")
       return proddetails
    }
    public async removeproduct(): Promise<number>
    {
      await this.page.getByText(this.removecart).click()
       let count=await this.page.locator(this.prodname).count()
       return count
    }
    public async checkout()
    {
        await this.page.locator(this.gotocart).click()
    }
    public async getFirstnamestatus()
    {

        //return true or false based on firstname is visible or not
    }

   
}