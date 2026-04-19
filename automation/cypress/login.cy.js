describe('Login Feature', () => {

    beforeEach(() => {
      cy.visit('/login');
    });
  
    it('TC01 - should login with valid credentials', () => {
      cy.get('[data-testid="email"]').type('test@test.com');
      cy.get('[data-testid="password"]').type('Password123!');
      cy.get('[data-testid="login-btn"]').click();
  
      cy.url().should('include', '/dashboard');
    });
  
    it('TC02 - should show error with invalid password', () => {
      cy.get('[data-testid="email"]').type('test@test.com');
      cy.get('[data-testid="password"]').type('WrongPassword');
      cy.get('[data-testid="login-btn"]').click();
  
      cy.contains('Invalid credentials').should('be.visible');
    });
  
    it('TC03 - should validate required fields', () => {
      cy.get('[data-testid="login-btn"]').click();
  
      cy.contains('Email is required').should('be.visible');
      cy.contains('Password is required').should('be.visible');
    });
  
  });