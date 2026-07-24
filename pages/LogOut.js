import { expect } from "@playwright/test";

export class LogOut{
    constructor(page){
        this.page = page;
        this.LogOut = page.getByRole('link',{name:'Log Out'});
        this.CustomerLoginHome = page.getByText('Customer Login');

    }

    async logOutUser(){
        await this.LogOut.click();
    }
    async homeLogin(){
        await expect(this.CustomerLoginHome).toBeVisible();
    }
    async goto() {
        await this.page.goto('https://parabank.parasoft.com/parabank/index.htm');

    }

}