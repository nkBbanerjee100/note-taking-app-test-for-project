/// <reference types="cypress" />
context('Waiting', () => {
  beforeEach(() => {

    cy.visit('https://example.cypress.io/commands/waiting')

  })



  // BE CAREFUL of adding unnecessary wait times.

  // https://on.cypress.io/best-practices#Unnecessary-Waiting



  // https://on.cypress.io/wait

  it('cy.wait() - wait for a specific amount of time', () => {







    const inputs = ['.wait-input1', '.wait-input2', '.wait-input3']

    inputs.forEach((selector) => {

      cy.get(selector).type('Wait 1000ms after typing')

      cy.wait(1000)

    })

  })



  it('cy.wait() - wait for a specific route', () => {

    // Listen to GET to comments/1

    cy.intercept('GET', '**/comments/*').as('getComment')





    // Trigger the network request via UI

    cy.get('.network-btn').click()





    // Wait for GET comments/1 and verify success status

    cy.wait('@getComment')

      .its('response.statusCode')

      .should('be.oneOf', [200, 304])

  })

})
