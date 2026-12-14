/**
 * E2E 2: el usuario filtra por categoría y busca por nombre.
 */
describe('Buscar y filtrar entrenamientos', () => {
  beforeEach(() => cy.visitWorkouts());

  it('filtra por la categoría Fuerza', () => {
    cy.contains('button', 'Fuerza').click();
    cy.contains('button', 'Fuerza').should('have.attr', 'aria-pressed', 'true');

    cy.get('[data-testid="workout-card"]').should('have.length', 3).each((card) => {
      cy.wrap(card).should('contain', 'Fuerza');
    });
  });

  it('busca por nombre y avisa cuando no hay resultados', () => {
    cy.get('#search').type('yoga');
    cy.get('[data-testid="workout-card"]').should('have.length', 1).and('contain', 'Yoga para la mañana');

    cy.get('#search').clear();
    cy.get('#search').type('natación');
    cy.contains('No hay entrenamientos que coincidan con tu búsqueda.').should('be.visible');
  });
});
