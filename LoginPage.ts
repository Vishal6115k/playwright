import { Base } from "./Base"

export class LoginPage extends Base
{
    username="//input[@name='username']"
    passwd="//input[@name='password']"
    submitbtn="//button[@type='submit']" 

   
    async login()
    {
       await this.page.locator(this.username).fill("Admin")
       await this.page.locator(this.passwd).fill("admin123")
       await this.page.locator(this.submitbtn).click();  
    }
}