
import { Base } from "./Base"


export class Dashboard extends Base
{
    dashboardheading="Dashboard"
    adminLink="//span[text()='Admin']"

    async verifyDashboardheading()
    {
        await this.page.waitForTimeout(5000)
        if(await this.page.getByText(this.dashboardheading).nth(0).isVisible())
            console.log("Login is success and Dashboard page is displayed")
        else
            console.log("Login is failed, Dashboard page not displayed")
    }
    async navigateToAdmin()
    {
        await this.page.waitForTimeout(5000)
        await this.page.locator(this.adminLink).click()
    }

}