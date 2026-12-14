import { defineConfig } from 'cypress';

/**
 * Configuración de Cypress (pruebas E2E).
 * La app debe estar corriendo en http://127.0.0.1:5173 (npm run dev).
 * `npm run e2e` la levanta, corre las pruebas y la detiene.
 */
export default defineConfig({
  e2e: {
    baseUrl: 'http://127.0.0.1:5173',
    specPattern: 'cypress/e2e/**/*.cy.js',
    supportFile: 'cypress/support/e2e.js',
    viewportWidth: 1280,
    viewportHeight: 800,
    video: false,
    defaultCommandTimeout: 8000,
  },
});
