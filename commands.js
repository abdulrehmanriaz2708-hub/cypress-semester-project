Cypress.Commands.add('login', (username, password) => {
  cy.visit('https://www.saucedemo.com', {
    timeout: 120000,
    onBeforeLoad(win) { win.onload = null }
  })
  cy.get('#user-name', {timeout: 60000}).type(username)
  cy.get('#password').type(password)
  cy.get('#login-button').click()
  cy.url({timeout: 60000}).should('include', '/inventory')
})