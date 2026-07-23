
import { test, expect } from '@playwright/test';
import { RegisterPage } from '../pages/RegisterPage';
import { registerUser } from '../data/registerData';
import {customerData} from '../data/customerData';
import { ContactUs } from '../pages/ContactUs';





test('', async ({ page }) => {

        const registerPage = new RegisterPage(page);
        const contactUs = new ContactUs(page);

         //Abrir URL
    await contactUs.goto();
    // clic registrar
    await registerPage.clickregisterLink();
    //registrarse
    await registerPage.registerUser(registerUser);
    // mensaje de confirmacion de regististro
    await registerPage.verifyCreatedAccount();

    //
    await contactUs.sendMessageCustumerCare(customerData);

    await contactUs.verifySentMessage();
    
});