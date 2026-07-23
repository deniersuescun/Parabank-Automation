import { test, expect } from '@playwright/test';
import { RegisterPage } from '../pages/RegisterPage';
import { registerUser } from '../data/registerData';
import { BillPay } from '../pages/BillPay';
import { billPayData } from '../data/billPayData';
import { FindTransactions } from '../pages/FindTransactions';



test('Find Transactions', async ({ page }) => {

    const registerPage = new RegisterPage(page);
    const billPay = new BillPay(page);
    const findTransactions = new FindTransactions(page);


   
    // Abrir link
    await findTransactions.goto();
    // clic registrar
    await registerPage.clickregisterLink();
    //registrarse
    await registerPage.registerUser(registerUser);

    //Realizar pago
    await billPay.billPayment(billPayData);

    //Validar mensaje OK
    await findTransactions.findTransactionsForAmount(billPayData.amount);

    // validar que se encuentra
    await findTransactions.verifyMessageTransactionResults();
});

