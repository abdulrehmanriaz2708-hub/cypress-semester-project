describe('Navigation Tests', () => {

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

  it('Navigation Test 1: Burger menu opens', () => {
    cy.get('#react-burger-menu-btn', {timeout: 30000}).click()
    cy.get('.bm-menu', {timeout: 30000}).should('be.visible')
  })

  it('Navigation Test 2: Can view product detail page', () => {
    cy.get('.inventory_item_name', {timeout: 30000}).first().click()
    cy.get('.inventory_details_name', {timeout: 30000}).should('be.visible')
  })

})