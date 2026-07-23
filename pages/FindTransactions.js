import { expect } from "@playwright/test"

export class FindTransactions{

    constructor(page){
        this.page = page;
        this.findTransactions = page.getByRole('link',{name:'Find Transactions'});
        this.findByAmount = page.locator('#amount');
        this.findTransactionsAmount = page.locator('#findByAmount');
        this.transactionResults = page.locator('#transactionTable');

    }

    async findTransactionsForAmount(amount){
        await this.findTransactions.click();
        await this.findByAmount.fill(amount.toString());
        await this.findTransactionsAmount.click();
    }

    async verifyMessageTransactionResults(){
        await expect(this.transactionResults).toBeVisible();
    }
    async goto() {
        await this.page.goto('https://parabank.parasoft.com/parabank/index.htm');
    }
}