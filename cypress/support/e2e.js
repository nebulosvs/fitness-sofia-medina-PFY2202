/**
 * Se carga antes de cada archivo de pruebas E2E.
 * Cypress limpia localStorage entre pruebas (testIsolation), así que cada prueba parte de cero.
 */
import './commands.js';
