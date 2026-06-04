/// <reference types="cypress" />
context('Viewport', () => {
  beforeEach(() => {
    cy.visit('https://example.cypress.io/commands/viewport')
  })

  it('cy.viewport() - set the viewport size and dimension', () => {
    // https://on.cypress.io/viewport

    cy.get('#navbar').should('be.visible')
    cy.viewport(320, 480)

    // the navbar should have collapse since our screen is smaller
    cy.get('#navbar').should('not.be.visible')
    cy.get('.navbar-toggle').should('be.visible').click()
    cy.get('.nav').find('a').should('be.visible')

    // lets see what our app looks like on a super large screen
    cy.viewport(2999, 2999)



    // cy.viewport() accepts a set of preset sizes


























    const presets = [

      'macbook-15',

      'macbook-13',

      'macbook-11',

      'ipad-2',

      'ipad-mini',

      'iphone-6+',

      'iphone-6',

      'iphone-5',

      'iphone-4',

      'iphone-3',

    ]

    presets.forEach((device) => {

      cy.viewport(device)

      cy.wait(200)

    })



    // cy.viewport() accepts an orientation for all presets


    cy.viewport('ipad-2', 'portrait')

    cy.wait(200)

    cy.viewport('iphone-4', 'landscape')

    cy.wait(200)



    // The viewport will be reset back to the default dimensions


    // in between tests (the default can be set in cypress.config.{js|ts})

  })

})
