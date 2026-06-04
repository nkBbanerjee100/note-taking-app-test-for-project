/// <reference types="cypress" />



/**

 * Helper that visits the Cypress examples navigation page and opens the Navigation demo.

 */

function openNavigationDemo() {

  cy.visit('https://example.cypress.io')

  cy.get('.navbar-nav').contains('Commands').click()

  cy.get('.dropdown-menu').contains('Navigation').click()

}



/**

 * Performs a round‑trip navigation check: go back, verify the pathname, go forward, verify again.

 */

function assertHistoryNavigation() {

  // initial page contains "navigation"

  cy.location('pathname').should('include', 'navigation')



  // go back

  cy.go('back')

  cy.location('pathname').should('not.include', 'navigation')



  // go forward

  cy.go('forward')

  cy.location('pathname').should('include', 'navigation')



  // numeric shortcuts

  cy.go(-1)

  cy.location('pathname').should('not.include', 'navigation')

  cy.go(1)

  cy.location('pathname').should('include', 'navigation')

}



context('Navigation', () => {

  beforeEach(() => {




    openNavigationDemo()

  })



  it('cy.go() - go back or forward in the browser\'s history', () => {

    // https://on.cypress.io/go

















    assertHistoryNavigation()

  })



  it('cy.reload() - reload the page', () => {

    // https://on.cypress.io/reload

    cy.reload()


    // reload the page without using the cache

    cy.reload(true)

  })




  it('cy.visit() - visit a remote url with callbacks', () => {

    // https://on.cypress.io/visit




    cy.visit('https://example.cypress.io/commands/navigation', {

      timeout: 50000, // increase total time for the visit to resolve


      onBeforeLoad(contentWindow) {

        // contentWindow is the remote page's window object


        expect(typeof contentWindow).to.be.equal('object')

      },


      onLoad(contentWindow) {

        // contentWindow is the remote page's window object


        expect(typeof contentWindow).to.be.equal('object')

      },

    })

  })
