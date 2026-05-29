/// <reference types="cypress" />


context('Location', () => {

  beforeEach(() => {



    cy.visit('https://example.cypress.io/commands/location');

  });



  it('cy.hash() - get the current URL hash', () => {




    cy.hash().should('be.empty');

  });



  it('cy.location() - get window.location', () => {














    cy.location().should((loc) => {

      expect(loc.hash).to.be.empty;

      expect(loc.href).to.eq('https://example.cypress.io/commands/location');

      expect(loc.host).to.eq('example.cypress.io');

      expect(loc.hostname).to.eq('example.cypress.io');

      expect(loc.origin).to.eq('https://example.cypress.io');

      expect(loc.pathname).to.eq('/commands/location');

      expect(loc.port).to.eq('');

      expect(loc.protocol).to.eq('https:');

      expect(loc.search).to.be.empty;

    });

  });



  it('cy.url() - get the current URL', () => {





    cy.url().should('eq', 'https://example.cypress.io/commands/location');

  });

});
