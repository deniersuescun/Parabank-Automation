import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',

  // Ejecutar pruebas en paralelo
  fullyParallel: true,

  // Evita subir test.only en CI
  forbidOnly: !!process.env.CI,

  // Reintentos
  retries: 1,

  // Número de workers en CI
  workers: process.env.CI ? 1 : undefined,

  // Reportes
  reporter: [
    ['list'],
    ['html', { open: 'on-failure' }]
  ],

  use: {
    // Evidencias
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',

    // Navegador
    headless: false,
    viewport: null,

    launchOptions: {
      args: ['--start-maximized'],
    },
  },

  // Navegadores
  projects: [
    {
      name: 'chromium',
    },

    // Descomenta si quieres ejecutar en Firefox
    /*
    {
      name: 'firefox',
    },
    */

    // Descomenta si quieres ejecutar en WebKit (Safari)
    /*
    {
      name: 'webkit',
    },
    */
  ],
});