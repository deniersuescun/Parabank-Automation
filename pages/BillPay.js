import { expect } from "@playwright/test";



export class BillPay {

    constructor (page){
            this.page = page;
            this.BillPay = page.getByRole('link', {name: 'Bill Pay'});
            this.payeeName = page.locator('[name="payee.name"]');
            this.address = page.locator('[name="payee.address.street"]');
            this.city = page.locator('[name="payee.address.city"]');
            this.state = page.locator('[name="payee.address.state"]');
            this.zipCode = page.locator('[name="payee.address.zipCode"]');
            this.phone = page.locator('[name="payee.phoneNumber"]');
            this.account = page.locator('[name="payee.accountNumber"]');
            this.verifyAccount = page.locator('[name="verifyAccount"]');
            this.amount = page.locator('[name="amount"]');
            this.fromAccount = page.locator('[name="fromAccountId"]');
            this.sendPayment = page.getByRole('button', { name: 'Send Payment' });
            this.messageCompleteBill = page.getByText('Bill Payment Complete');


    }

    async billPayment(data) {

    await this.BillPay.click()
    await this.payeeName.fill(data.payeeName);
    await this.address.fill(data.address);
    await this.city.fill(data.city);
    await this.state.fill(data.state);
    await this.zipCode.fill(data.zipCode);
    await this.phone.fill(data.phone);
    await this.account.fill(data.account);
    await this.verifyAccount.fill(data.verifyAccount);
    await this.amount.fill(data.amount.toString());
    await this.fromAccount.selectOption({ index: 0 });
    await this.sendPayment.click();

    }
    async goto() {
        await this.page.goto('https://parabank.parasoft.com/parabank/index.htm');

}
 async verifyMessageBillPaymentComplete(){
    await expect(this.messageCompleteBill);

 }

}