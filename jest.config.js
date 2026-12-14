/**
 * Configuración de Jest.
 * - jest-fixed-jsdom: entorno jsdom con fetch/Request/Response de Node, recomendado por MSW 2.
 * - setupTests.js: jest-dom + servidor MSW para todas las pruebas.
 * - Umbral de cobertura: 90% en sentencias, ramas, funciones y líneas.
 */
export default {
  testEnvironment: 'jest-fixed-jsdom',
  testEnvironmentOptions: { customExportConditions: [''] },
  setupFilesAfterEnv: ['<rootDir>/src/setupTests.js'],
  testMatch: ['<rootDir>/src/**/*.test.{js,jsx}'],
  moduleNameMapper: {
    '\\.(css|less|scss)$': 'identity-obj-proxy',
  },
  transform: {
    '^.+\\.m?[jt]sx?$': 'babel-jest',
  },
  // Algunas dependencias de MSW se publican solo como ESM (.mjs): Babel las transforma para Jest.
  transformIgnorePatterns: ['/node_modules/(?!(rettime|until-async)/)(?!.*\\.mjs$)'],
  collectCoverageFrom: [
    'src/**/*.{js,jsx}',
    '!src/main.jsx',
    '!src/mocks/browser.js',
    '!src/setupTests.js',
    '!src/test-utils/**',
    '!src/__tests__/**',
  ],
  coverageReporters: ['text', 'text-summary', 'html', 'lcov'],
  coverageThreshold: {
    global: { statements: 90, branches: 90, functions: 90, lines: 90 },
  },
};
