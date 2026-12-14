/**
 * E2E 5: el usuario se registra, define su meta semanal y ve su avance.
 */
describe('Registro de usuario y meta semanal', () => {
  it('valida el formulario, guarda el perfil y muestra el avance de la meta', () => {
    cy.visit('/');
    cy.contains('a', 'Registrarme').click();

    cy.contains('button', 'Guardar perfil').click();
    cy.contains('Ingresa tu nombre (mínimo 2 letras).').should('be.visible');
    cy.contains('Selecciona un objetivo.').should('be.visible');

    cy.get('#name').type('Sofía');
    cy.get('#goal').select('Ganar fuerza');
    cy.get('#weeklyGoal').clear();
    cy.get('#weeklyGoal').type('1');
    cy.contains('button', 'Guardar perfil').click();
    cy.contains('¡Perfil guardado!').should('be.visible');
    cy.contains('Hola, Sofía').should('be.visible');

    cy.contains('a', 'Entrenamientos').click();
    cy.openWorkout('Yoga para la mañana');
    cy.contains('button', 'Agregar a mi plan').click();
    cy.contains('a', 'Mi plan').click();
    cy.contains('Meta semanal: 0 de 1 sesiones');
    cy.contains('button', 'Registrar sesión').click();
    cy.contains('Meta semanal: 1 de 1 sesiones');
    cy.contains('¡Cumpliste tu meta semanal!').should('be.visible');
  });
});
