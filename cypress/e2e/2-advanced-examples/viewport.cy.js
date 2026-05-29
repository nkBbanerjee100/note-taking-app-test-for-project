/// <reference types="cypress" />

context('Viewport', () => {

  beforeEach(() => {



    cy.visit('https://example.cypress.io/commands/viewport');

  });



  it('cy.viewport() - set the viewport size and dimension', () => {


    cy.get('#navbar').should('be.visible');

    cy.viewport(320, 480);

    cy.get('#navbar').should('not.be.visible');

    cy.get('.navbar-toggle').should('be.visible').click();

    cy.get('.nav').find('a').should('be.visible');





    // Large screen

    cy.viewport(2999, 2999);







    // Preset devices with short waits for visual clarity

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

    ];

    presets.forEach((p) => {

      cy.viewport(p);

      cy.wait(200);

    });












































    // Orientation examples

    cy.viewport('ipad-2', 'portrait');

    cy.wait(200);

    cy.viewport('iphone-4', 'landscape');

    cy.wait(200);

  });

});
