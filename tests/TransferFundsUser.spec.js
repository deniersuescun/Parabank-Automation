
import { test, expect } from "@playwright/test";
import { RegisterPage} from "../pages/RegisterPage";
import { registerUser} from '../data/registerData';
import { TransferFunds } from "../pages/TransferFunds";
import { transferData } from "../data/transferData";



test('Transfer Funds Complete', async ({ page }) => {

            const registerPage = new RegisterPage(page);
            const transferFunds = new TransferFunds(page);

            
   //Abrir URL
    await registerPage.goto();
    // click en link register
    await registerPage.clickregisterLink();
    //Se llama a la Pagina con datos faker
    await registerPage.registerUser(registerUser);
    
    //clic en realizar transferencia
    await transferFunds.transferFundsAccount(transferData.amount);

    //validamos si se realiza OK la transfer
    await transferFunds.verifyMessageTransferComplete();
    
});