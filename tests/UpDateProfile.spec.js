import { test, expect } from '@playwright/test';
import { RegisterPage } from '../pages/RegisterPage';
import { registerUser } from '../data/registerData';
import { UpDateProfile} from '../data/UpDateProfile';
import { UpDateProfileUser } from '../pages/UpDateProfileUser';



test('Up Date information Contact', async ({ page }) => {

    const registerPage = new RegisterPage(page);
    const upDateProfileUser = new UpDateProfileUser(page);


    //Abrir URL
    await upDateProfileUser.goto();
    // clic registrar
    await registerPage.clickregisterLink();
    //registrarse
    await registerPage.registerUser(registerUser);
    // mensaje de confirmacion de regististro
    await registerPage.verifyCreatedAccount();

    //Modificar datos
    await upDateProfileUser.upDateUser(UpDateProfile);

    // Verificar mensaje
    await upDateProfileUser.verifyMessageProfileUpDate();

    
    
});