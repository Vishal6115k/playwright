import {test} from "@playwright/test";
import { Dashboard } from "../DashboardPage";
import { AdminUserPage } from "../AdminPage";
import { LoginPage } from "../LoginPage";

let login:LoginPage
let dashboard:Dashboard
let admin:AdminUserPage

test.beforeEach( async({browser})=>{
    let page=await browser.newPage()
    login=new LoginPage(page)
    dashboard=new Dashboard(page)
    admin=new AdminUserPage(page)

})

test("Validate login functionality", async({page})=>{
  await login.openurl()
  await login.login()
  await dashboard.verifyDashboardheading()
})

test("Search for admin user", async({page})=>{
  await login.openurl()
  await login.login()
  await dashboard.navigateToAdmin()
  await admin.searchUser()
  await admin.verifyUserFoundOrNot()

})