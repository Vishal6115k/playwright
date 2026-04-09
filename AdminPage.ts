import { Base } from "./Base"

export class AdminUserPage extends Base
{
    username="//label[.='Username']/parent::div[1]/following-sibling::div[1]/input"
    submitbtn="//button[@type='submit']"
    foundmsg="//span[contains(.,'Record Found')]"

    async searchUser()
    {
     await this.page.locator(this.username).fill("Admin")
     await this.page.locator(this.submitbtn).click()
    }
    async verifyUserFoundOrNot()
    {
        if(await this.page.locator(this.foundmsg).isVisible)
            console.log("User admin is found")
        else
            console.log("user admin not found")
    }

}
