/**
 * E2E 1: el usuario ve la lista de entrenamientos que entrega la API REST mock.
 */
describe('Listar entrenamientos', () => {
  it('muestra los 8 entrenamientos con título, categoría y duración', () => {
    cy.visitWorkouts();

    cy.contains('h1', 'Entrenamientos disponibles').should('be.visible');
    cy.contains('Mostrando 8 de 8 entrenamientos').should('be.visible');
    cy.contains('[data-testid="workout-card"]', 'Carrera continua').within(() => {
      cy.contains('Cardio');
      cy.contains('30 min');
      cy.contains('Nivel: Principiante');
    });
  });
});
