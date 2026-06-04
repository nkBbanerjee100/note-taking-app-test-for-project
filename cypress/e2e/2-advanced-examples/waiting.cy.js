/// <reference types="cypress" />

context('Waiting', () => {

  const visitPage = () => {

    cy.visit('https://example.cypress.io/commands/waiting');

  };



  beforeEach(() => {





    visitPage();

  });




  it('cy.wait() - wait for a specific amount of time', () => {








    // Demonstrate explicit waits; consider removing in real tests.

    cy.get('.wait-input1').type('Wait 1000ms after typing');

    cy.wait(1000);

    cy.get('.wait-input2').type('Wait 1000ms after typing');

    cy.wait(1000);

    cy.get('.wait-input3').type('Wait 1000ms after typing');

    cy.wait(1000);

  });



  it('cy.wait() - wait for a specific route', () => {












    cy.intercept('GET', '**/comments/*').as('getComment');

    cy.get('.network-btn').click();

    cy.wait('@getComment').its('response.statusCode').should('be.oneOf', [200, 304]);

  });

});
