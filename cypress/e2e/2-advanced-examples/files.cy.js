/// <reference types="cypress" />






// JSON fixture file can be loaded directly using the built‑in bundler

const requiredExample = require('../../fixtures/example');



context('Files', () => {

  beforeEach(() => {







    cy.visit('https://example.cypress.io/commands/files');

    // Load example.json fixture and alias it for later use

    cy.fixture('example.json').as('example');

  });



  it('cy.fixture() - load a fixture', () => {















    // Intercept a GET request and reply with the fixture content

    cy.intercept('GET', '**/comments/*', { fixture: 'example.json' }).as('getComment');

    cy.get('.fixture-btn').click();

    cy.wait('@getComment')

      .its('response.body')

      .should('have.property', 'name')



      .and('include', 'Using fixtures to represent data');

  });



  it('cy.fixture() or require - load a fixture', function () {











    // Access the fixture via the test context (function() provides `this`)

    expect(this.example, 'fixture in the test context').to.deep.equal(requiredExample);

    // Or use Cypress chainable assertions

    cy.wrap(this.example).should('deep.equal', requiredExample);

  });



  it('cy.readFile() - read file contents', () => {





    // Read the Cypress config file and assert it is a string

    cy.readFile(Cypress.config('configFile')).then((config) => {




      expect(config).to.be.a('string');

    });

  });



  it('cy.writeFile() - write to a file', () => {


    // Generate a fixture from a remote request

    cy.request('https://jsonplaceholder.cypress.io/users').then((response) => {

      cy.writeFile('cypress/fixtures/users.json', response.body);

    });

    cy.fixture('users').should((users) => {

      expect(users[0].name).to.exist;

    });


















    // Write a static JSON object to a fixture file

    cy.writeFile('cypress/fixtures/profile.json', {

      id: 8739,

      name: 'Jane',

      email: 'jane@example.com',



    });

    cy.fixture('profile').should((profile) => {





      expect(profile.name).to.eq('Jane');

    });

  });

});
