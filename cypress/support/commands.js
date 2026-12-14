/**
 * Comandos personalizados de Cypress.
 */

/** Abre la app y espera a que la API REST mock (MSW) entregue la lista de entrenamientos. */
Cypress.Commands.add('visitWorkouts', () => {
  cy.visit('/');
  cy.get('[data-testid="workout-card"]').should('have.length', 8);
});

/** Abre el detalle de un entrenamiento desde la lista, por su título. */
Cypress.Commands.add('openWorkout', (title) => {
  cy.contains('[data-testid="workout-card"]', title).within(() => {
    cy.contains('a', 'Ver detalles').click();
  });
  cy.contains('h1', title).should('be.visible');
});
