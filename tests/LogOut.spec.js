
import { test, expect } from '@playwright/test';
import { LoginUser } from "../pages/LoginUser";
import { userExisting } from "../data/userExisting";
import { LogOut } from '../pages/logOut';




test('Log Out User', async ({ page }) => {

    const loginUser = new LoginUser (page);
    const logOut = new LogOut(page);


    //abri URL
    await logOut.goto();

    // realizar login
    await loginUser.loginUser(userExisting);


    // Verificar el home

    await loginUser.verifyMessageWelcome();

    // realizar log out
    await logOut.logOutUser();
    // valdiar pantalla de login
    await logOut.verifyLogout();

    
});