/// <reference types="cypress" />



context('Waiting', () => {

  beforeEach(() => {





    cy.visit('https://example.cypress.io/commands/waiting');

  });




  /** Helper to type into an input and then wait for a given duration */

  function typeAndWait(selector, text, waitMs) {

    cy.get(selector).type(text);

    cy.wait(waitMs);

  }



  it('cy.wait() - wait for a specific amount of time', () => {








    typeAndWait('.wait-input1', 'Wait 1000ms after typing', 1000);

    typeAndWait('.wait-input2', 'Wait 1000ms after typing', 1000);

    typeAndWait('.wait-input3', 'Wait 1000ms after typing', 1000);

  });



  it('cy.wait() - wait for a specific route', () => {

    // Listen to GET to comments/1


    cy.intercept('GET', '**/comments/*').as('getComment');






    // Trigger the request via the UI

    cy.get('.network-btn').click();







    // Wait for the request and assert status

    cy.wait('@getComment')

      .its('response.statusCode')

      .should('be.oneOf', [200, 304]);

  });

});
