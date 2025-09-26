/* eslint-disable no-undef */
describe('Form Tests', () => {
  beforeEach(() => {
    cy.visit('http://localhost:1234');
    cy.contains(/card sets/i).click();
  });

  it('should show error when submitting empty form', () => {
    cy.contains(/add new set/i).click();
    cy.get('input[type="submit"]').click({ force: true });
    cy.contains(/title cannot be empty/i).should('exist');
  });

  it('should create set successfully with valid input', () => {
    cy.contains(/add new set/i).click();
    cy.get('input[name="titleInput"]').type('Cypress Test Set');
    cy.get('input[type="submit"]').click();
    cy.contains('Cypress Test Set').should('exist');
  });
});

describe('Add Card Form', () => {
  it('should show error when submitting empty card form', () => {
    cy.visit('http://localhost:1234');
    cy.contains(/card sets/i).click();

    // Create a new set 
    cy.contains(/add new set/i).click();
    cy.get('input[name="titleInput"]').type('Set For Cards');
    cy.get('input[type="submit"]').click();

    // Click on the newly created set
    cy.contains('Set For Cards').should('exist').click();

    // Wait a bit for the page to load and try to submit empty form
    cy.wait(1000);
    cy.get('input[type="submit"][value="Add Card"]', { timeout: 10000 }).click({
      force: true,
    });
    cy.contains(/cannot be empty/i).should('exist');
  });

  it('should add card successfully with valid input', () => {
    cy.visit('http://localhost:1234');
    cy.contains(/card sets/i).click();

    // Create a new set 
    cy.contains(/add new set/i).click();
    cy.get('input[name="titleInput"]').type('Set For Cards 2');
    cy.get('input[type="submit"]').click();

    // Click on the newly created set
    cy.contains('Set For Cards 2').should('exist').click();

    // Wait and fill in the card form with force: true
    cy.wait(1000);
    cy.get('input[name="termInput"]', { timeout: 10000 }).type('Test Term', {
      force: true,
    });
    cy.get('input[name="descriptionInput"]').type('Test Description', {
      force: true,
    });
    cy.get('input[type="submit"][value="Add Card"]').click({ force: true });

    // Verify the card was added
    cy.contains('Test Term').should('exist');
    cy.contains('Test Description').should('exist');
  });
});
