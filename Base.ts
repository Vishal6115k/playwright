import {Page} from "@playwright/test"

export class Base
{
    page:Page

    constructor(page:Page)
    {
        this.page=page
    }
    async openurl()
    {
       await this.page.goto("https://www.saucedemo.com")
    }
}
