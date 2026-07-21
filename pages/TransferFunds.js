import { expect } from "@playwright/test";



export class TransferFunds{

    constructor(page){
        this.page = page;
        this.transferFundsUser = page.getByRole('link',{name:'Transfer Funds'});
        this.amountAccount = page.locator('#amount');
        this.fromAccount  = page.locator('#fromAccountId');
        this.toAccount  = page.locator('#toAccountId');
        this.buttonTransfer = page.getByRole('button',{name:'Transfer'});
        this.messageTranferComplete = page.getByText('Transfer Complete!');

    }

    async goto() {
        await this.page.goto('https://parabank.parasoft.com/parabank/index.htm');

    }

    async transferFundsAccount (amount){
        await this.transferFundsUser.click();
        await this.amountAccount.fill(amount.toString());
        await this.fromAccount.selectOption({ index: 0 });
        await this.toAccount.selectOption({ index: 0 });
        await this.buttonTransfer.click();

    }

    async verifyMessageTransferComplete (){
        await expect (this.messageTranferComplete).toBeVisible();

    }

}