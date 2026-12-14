import { setupServer } from 'msw/node';
import { handlers } from './handlers.js';

/** Servidor MSW para Node (lo usa Jest). */
export const server = setupServer(...handlers);
