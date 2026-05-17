describe('Task 2 - Assertions Aliases Custom Commands', () => {

  beforeEach(() => {
    cy.visit('https://www.saucedemo.com', {
      timeout: 120000,
      onBeforeLoad(win) { win.onload = null }
    })
    cy.get('#user-name', {timeout: 60000}).type('standard_user')
    cy.get('#password').type('secret_sauce')
    cy.get('#login-button').click()
    cy.url({timeout: 60000}).should('include', '/inventory')
  })

  it('Assertion 1: Title should be visible', () => {
    cy.get('.title', {timeout: 30000}).should('be.visible')
  })

  it('Assertion 2: Title should say Products', () => {
    cy.get('.title', {timeout: 30000}).should('have.text', 'Products')
  })

  it('Assertion 3: Cart link should exist', () => {
    cy.get('.shopping_cart_link', {timeout: 30000})
      .should('have.attr', 'href', '/cart.html')
  })

  it('Negative Assertion: Error should not exist after login', () => {
    cy.get('[data-test="error"]').should('not.exist')
  })

  it('Alias: Save cart button and use it', () => {
    cy.get('.shopping_cart_link', {timeout: 30000}).as('cartButton')
    cy.get('@cartButton').should('be.visible')
    cy.get('@cartButton').click()
    cy.url().should('include', '/cart')
  })

})