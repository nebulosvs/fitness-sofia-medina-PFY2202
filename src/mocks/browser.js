import { setupWorker } from 'msw/browser';
import { handlers } from './handlers.js';

/** Service Worker de MSW para el navegador (app en desarrollo y Cypress). */
export const worker = setupWorker(...handlers);
