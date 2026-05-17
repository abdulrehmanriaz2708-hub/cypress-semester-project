describe('Form Tests', () => {

  it('Form Test 1: Checkout form works', () => {
    cy.visit('https://www.saucedemo.com')
    cy.get('#user-name').type('standard_user')
    cy.get('#password').type('secret_sauce')
    cy.get('#login-button').click()
    cy.get('.btn_primary').first().click()
    cy.get('.shopping_cart_link').click()
    cy.get('#checkout').click()
    cy.get('#first-name').type('Ali')
    cy.get('#last-name').type('Hassan')
    cy.get('#postal-code').type('54000')
    cy.get('#continue').click()
    cy.get('.summary_info').should('be.visible')
  })

})