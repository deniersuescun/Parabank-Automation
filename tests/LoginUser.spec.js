
import {test, expect} from "@playwright/test";
import { LoginUser } from "../pages/LoginUser";
import { userExisting } from "../data/userExisting";


test('Login User', async ({ page }) => {

    const loginUser = new LoginUser (page);

    //Abrir URL 
    await loginUser.goto();

    // Loguearse
    await loginUser.loginUser(userExisting);


    // Verificar el home

    await loginUser.verifyMessageWelcome();
    
});