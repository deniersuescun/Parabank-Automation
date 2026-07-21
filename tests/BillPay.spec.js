import { test, expect } from '@playwright/test';
import { RegisterPage } from '../pages/RegisterPage';
import { registerUser } from '../data/registerData';
import { BillPay } from '../pages/BillPay';
import { billPayData } from '../data/billPayData';



test('Bill Payment Complete', async ({ page }) => {

    const registerPage = new RegisterPage(page);
    const billPay = new BillPay(page);

   
    // Abrir link
    await billPay.goto();
    // clic registrar
    await registerPage.clickregisterLink();
    //registrarse
    await registerPage.registerUser(registerUser);

    //Realizar pago
    await billPay.billPayment(billPayData);

    //Validar mensaje OK
    await billPay.verifyMessageBillPaymentComplete();
});