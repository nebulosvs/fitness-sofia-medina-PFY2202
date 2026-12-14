/**
 * E2E 4: el usuario agrega entrenamientos a su plan, registra sesiones
 * y su avance se mantiene al recargar la página (localStorage).
 */
describe('Seguir mi plan de ejercicio', () => {
  it('agrega al plan, registra sesiones y el avance se mantiene al recargar', () => {
    cy.visitWorkouts();
    cy.openWorkout('Carrera continua');
    cy.contains('button', 'Agregar a mi plan').click();
    cy.get('[data-testid="plan-count"]').should('have.text', '1');

    cy.contains('a', 'Mi plan').click();
    cy.url().should('include', '/mi-plan');
    cy.contains('[data-testid="plan-item"]', 'Carrera continua').within(() => {
      cy.contains('button', 'Registrar sesión').click();
      cy.contains('button', 'Registrar sesión').click();
      cy.contains('Sesiones: 2');
    });
    cy.get('[data-testid="summary-minutes"]').should('have.text', '1 h');

    cy.reload();
    cy.contains('[data-testid="plan-item"]', 'Carrera continua').should('contain', 'Sesiones: 2');
  });

  it('deshace una sesión y quita el entrenamiento del plan', () => {
    cy.visitWorkouts();
    cy.openWorkout('Core y abdominales');
    cy.contains('button', 'Agregar a mi plan').click();
    cy.contains('button', 'Registrar sesión completada').click();
    cy.contains('Sesiones registradas: 1');

    cy.contains('a', 'Mi plan').click();
    cy.contains('button', 'Deshacer').click();
    cy.contains('[data-testid="plan-item"]', 'Core y abdominales').should('contain', 'Sesiones: 0');
    cy.contains('button', 'Quitar').click();
    cy.contains('Tu plan está vacío').should('be.visible');
  });
});
