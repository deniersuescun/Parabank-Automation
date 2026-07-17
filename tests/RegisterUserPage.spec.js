import {test, expect } from "@playwright/test";
import { RegisterPage } from "../pages/RegisterPage";
import { registerUser } from '../data/registerData';



test ('Register new User', async ({page}) => {

    const registerPage =  new RegisterPage(page);
    


   //Abrir URL
    await registerPage.goto();
    // click en link register
    await registerPage.clickregisterLink();
    //Se llama a la Pagina con datos faker
    await registerPage.registerUser(registerUser);
       

    await registerPage.verifyCreatedAccount();


});