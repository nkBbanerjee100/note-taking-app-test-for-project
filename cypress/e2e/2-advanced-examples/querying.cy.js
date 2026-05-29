/// <reference types="cypress" />



/**

 * Helper to assert a button with specific selector contains expected text.

 */

function assertButton(selector, expected) {

  cy.get(selector).should('contain', expected);

}



/**

 * Helper to assert a data-test element has specific class, attribute and css.

 */

function assertDataTest(selector) {

  cy.get(selector)

    .should('have.class', 'example')

    .invoke('attr', 'data-test-id')

    .should('equal', 'test-example')

    .invoke('css', 'position')

    .should('equal', 'static')

    .should('have.attr', 'data-test-id', 'test-example')

    .and('have.css', 'position', 'static');

}



context('Querying', () => {

  beforeEach(() => {






    cy.visit('https://example.cypress.io/commands/querying');

  });



  it('cy.get() - query DOM elements', () => {

    // https://on.cypress.io/get





























    assertButton('#query-btn', 'Button');

    assertButton('.query-btn', 'Button');

    assertButton('#querying .well>button:first', 'Button');

    assertDataTest('[data-test-id="test-example"]');

  });



  it('cy.contains() - query DOM elements with matching content', () => {

    // https://on.cypress.io/contains

    cy.get('.query-list')

      .contains('bananas')


      .should('have.class', 'third');




    cy.get('.query-list')

      .contains(/^b\w+/)


      .should('have.class', 'third');



    cy.get('.query-list')

      .contains('apples')


      .should('have.class', 'first');





    cy.get('#querying')

      .contains('ul', 'oranges')


      .should('have.class', 'query-list');



    cy.get('.query-button')

      .contains('Save Form')



      .should('have.class', 'btn');

  });



  it('.within() - query DOM elements within a specific element', () => {

    // https://on.cypress.io/within

    cy.get('.query-form').within(() => {





      cy.get('input:first').should('have.attr', 'placeholder', 'Email');

      cy.get('input:last').should('have.attr', 'placeholder', 'Password');

    });

  });



  it('cy.root() - query the root DOM element', () => {

    // https://on.cypress.io/root




    cy.root().should('match', 'html');



    cy.get('.query-ul').within(() => {





      cy.root().should('have.class', 'query-ul');

    });

  });



  it('best practices - selecting elements', () => {

    // https://on.cypress.io/best-practices#Selecting-Elements

    cy.get('[data-cy=best-practices-selecting-elements]').within(() => {

























      cy.get('button').click();

      cy.get('.btn.btn-large').click();

      cy.get('[name=submission]').click();

      cy.get('#main').click();

      cy.get('#main[role=button]').click();

      cy.contains('Submit').click();

      cy.get('[data-cy=submit]').click();

    });

  });

});