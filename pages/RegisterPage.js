import { expect } from "@playwright/test";
export class RegisterPage {


constructor (page) {

     this.page = page;
     this.registerLink = page.getByRole('link', {name: 'Register'})
     this.firstName = page.locator('[id="customer.firstName"]');
     this.lastName = page.locator('[id="customer.lastName"]');
     this.addressUser = page.locator('[id="customer.address.street"]');
     this.cityUser = page.locator('[id="customer.address.city"]');
     this.stateUser = page.locator('[id="customer.address.state"]');
     this.postalCode = page.locator('[id="customer.address.zipCode"]');
     this.phoneNumber = page.locator('[id="customer.phoneNumber"]');
     this.ssn = page.locator('[id="customer.ssn"]');
     this.userName = page.locator('[id="customer.username"]');
     this.password = page.locator('[id="customer.password"]');
     this.confirmPassword = page.locator('#repeatedPassword');
     this.buttonRegister = page.getByRole('button', {name:'REGISTER'})
     this.messageCreated = page.getByText('Your account was created successfully. You are now logged in.');

}

async goto() {
        await this.page.goto('https://parabank.parasoft.com/parabank/index.htm');

   }

async clickregisterLink(){
        await this.registerLink.click();

}

async registerUser(user){

    await this.firstName.fill(user.firstName);
    await this.lastName.fill(user.lastName);
    await this.addressUser.fill(user.address);
    await this.cityUser.fill(user.city);
    await this.stateUser.fill(user.state);
    await this.postalCode.fill(user.postalCode);
    await this.phoneNumber.fill(user.phone);
    await this.ssn.fill(user.ssn);
    await this.userName.fill(user.username);
    await this.password.fill(user.password);
    await this.confirmPassword.fill(user.confirmPassword);

    await this.buttonRegister.click();
}


async verifyCreatedAccount(){
    await expect(this.messageCreated).toBeVisible();
}

}