import { expect } from "@playwright/test";

export class UpDateProfileUser {

    constructor(page){
        this.page = page;
        this.UpDateContacInfo = page.getByRole('link',{name:'Update Contact Info'});
        this.firstName = page.locator('[id="customer.firstName"]');
        this.lastName = page.locator('[id="customer.lastName"]');
        this.address = page.locator('[id="customer.address.street"]');
        this.city = page.locator('[id="customer.address.city"]');
        this.state = page.locator('[id="customer.address.state"]');
        this.zipCode = page.locator('[id="customer.address.zipCode"]');
        this.phone = page.locator('[id="customer.phoneNumber"]');
        this.buttonUpDate = page.getByRole('button', {name:'Update Profile'});
        this.messageUpDated =page.locator('#updateProfileResult');
    }

   
    async upDateUser(UpDateProfile) {

    await this.UpDateContacInfo.click();

    await this.page.waitForURL('**/updateprofile.htm');

    await expect(this.firstName).not.toHaveValue('', { timeout: 10000 });
    await this.firstName.fill(UpDateProfile.firstName);
    await this.lastName.fill(UpDateProfile.lastName);
    await this.address.fill(UpDateProfile.address);
    await this.city.fill(UpDateProfile.city);
    await this.state.fill(UpDateProfile.state);
    await this.zipCode.fill(UpDateProfile.zipCode);
    await this.phone.fill(UpDateProfile.phone);

    await this.buttonUpDate.click();
}
         
    

    async verifyMessageProfileUpDate(){
        await expect (this.messageUpDated).toBeVisible();


    }
    async goto() {
        await this.page.goto('https://parabank.parasoft.com/parabank/index.htm');

    }


}