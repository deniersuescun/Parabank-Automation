import { test, expect } from "@playwright/test";
import { OpenNewAccount } from "../pages/OpenNewAccount";
import { RegisterPage} from "../pages/RegisterPage";
import { registerUser} from '../data/registerData';




test('Open New Account', async ({ page }) => {

    const openNewAccount = new OpenNewAccount(page);
    const registerPage = new RegisterPage(page);
   

    // Abrir URL
    await openNewAccount.goto();

    await registerPage.clickregisterLink();

    await registerPage.registerUser(registerUser);

    await openNewAccount.openNewAccount();

    await openNewAccount.verifyMessageOpenAccount();   
    
    
});