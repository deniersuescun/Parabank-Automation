import { expect } from "@playwright/test";


export class LoginUser {

constructor (page) {

        this.page = page;
        this.userName = page.locator('[name="username"]');
        this.password = page.locator('[name="password"]');
        this.buttonLogin = page.getByRole('button',{name: 'log in'});
        this.messageHome = page.getByText('Account Services');

}

async loginUser(userExisting){
        await this.userName.fill(userExisting.username);
        await this.password.fill(userExisting.password)
        await this.buttonLogin.click();

}

async goto() {
        await this.page.goto('https://parabank.parasoft.com/parabank/index.htm');

   }

async verifyMessageWelcome(){

        await expect(this.messageHome).toBeVisible();

}


}