/**
 * Configuración global de las pruebas:
 *  - Matchers de jest-dom (toBeInTheDocument, toHaveTextContent, ...).
 *  - Servidor MSW: responde a todas las llamadas REST y GraphQL.
 *    Si una prueba hace una petición sin handler, la prueba falla.
 */
import '@testing-library/jest-dom';
import { server } from './mocks/server.js';

beforeAll(() => server.listen({ onUnhandledRequest: 'error' }));
afterEach(() => {
  server.resetHandlers();
  window.localStorage.clear();
});
afterAll(() => server.close());
