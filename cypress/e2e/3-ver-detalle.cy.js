/**
 * E2E 3: el usuario abre el detalle y ve los datos de la API GraphQL mock
 * (ejercicios, repeticiones y calorías quemadas).
 */
describe('Ver detalle de un entrenamiento', () => {
  it('muestra ejercicios, repeticiones y calorías, y permite volver a la lista', () => {
    cy.visitWorkouts();
    cy.openWorkout('Fuerza tren superior');

    cy.url().should('include', '/entrenamientos/2');
    cy.contains('280 kcal').should('be.visible');
    cy.contains('45 min').should('be.visible');
    cy.get('table').within(() => {
      cy.get('tbody tr').should('have.length', 4);
      cy.contains('tr', 'Press de banca').should('contain', '10').and('contain', '90 s');
    });

    cy.contains('a', 'Volver a entrenamientos').click();
    cy.get('[data-testid="workout-card"]').should('have.length', 8);
  });

  it('muestra un aviso si el entrenamiento no existe', () => {
    cy.visit('/entrenamientos/999');
    cy.contains('No encontramos este entrenamiento.').should('be.visible');
  });
});
