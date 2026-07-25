import { expect } from "@playwright/test";

export class LogOut{
    constructor(page){
        this.page = page;
        this.logOut = page.getByRole('link',{name:'Log Out'});
        this.customerLoginHome = page.getByText('Customer Login');

    }

    async logOutUser(){
        await this.logOut.click();
    }
    async verifyLogout(){
        await expect(this.customerLoginHome).toBeVisible();
    }
    async goto() {
        await this.page.goto('https://parabank.parasoft.com/parabank/index.htm');

    }

}