import { expect } from "@playwright/test";


export class ContactUs{

        constructor(page){
            this.page = page;
            this.buttonContactUs = page.getByRole('link', {name:'contact Us'});
            this.nameUser = page.locator('#name');
            this.emailUser = page.locator('#email');
            this.phoneUser = page.locator('#phone');
            this.messageUser = page.locator('#message');
            this.buttonSentMessage = page.getByRole('button',{name:'Send to Customer Care'});
            this.messageCostumerCare = page.getByText('A Customer Care Representative will be contacting you.');

        }

        async sendMessageCustumerCare(customerData){
            await this.buttonContactUs.click();
            await this.nameUser.fill(customerData.name);
            await this.emailUser.fill(customerData.email);
            await this.phoneUser.fill(customerData.phone);
            await this.messageUser.fill(customerData.message);
            await this.buttonSentMessage.click();
            
        }
        async verifySentMessage(){
            await expect(this.messageCostumerCare).toBeVisible();

        }
        async goto(){
            await this.page.goto('https://parabank.parasoft.com/parabank/index.htm');
        }


}