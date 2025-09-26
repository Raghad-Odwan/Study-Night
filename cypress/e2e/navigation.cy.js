/* eslint-disable no-undef */
describe('Navigation Tests', () => {
  beforeEach(() => {
    cy.visit('http://localhost:1234');
  });

  it('should navigate to Home page', () => {
    cy.contains(/home/i).click();
    cy.contains(/study night/i).should('exist');
  });

  it('should navigate to About page', () => {
    cy.contains(/about/i).click();
    cy.contains(/about/i).should('exist');
  });

  it('should navigate to Card Sets page', () => {
    cy.contains(/card sets/i).click();
    cy.contains(/study set library/i).should('exist');
  });
});
