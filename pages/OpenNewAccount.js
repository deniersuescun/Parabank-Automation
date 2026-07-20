import { expect } from "@playwright/test";

export class OpenNewAccount{

constructor (page){
        this.page = page;
        this.openAccount = page.getByRole('link', {name:'Open New Account'});
        this.typeAccount = page.locator('#type');
        this.fromAccountId = page.locator('#fromAccountId');
        this.buttonCreatedAccount = page.getByRole('button', { name: 'Open New Account' });
        this.messageAccountOpened = page.getByText('Congratulations, your account is now open.');

}
async openNewAccount(){
        await this.openAccount.click()
        await this.typeAccount.selectOption({ label: 'SAVINGS' });
        await this.fromAccountId.selectOption({ index: 0 });
        await this.buttonCreatedAccount.click();
        
        
}
async verifyMessageOpenAccount(){
        await expect(this.messageAccountOpened).toBeVisible();

}
async goto() {
        await this.page.goto('https://parabank.parasoft.com/parabank/index.htm');

}



}