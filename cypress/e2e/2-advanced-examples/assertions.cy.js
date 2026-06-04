/// <reference types="cypress" />



/** Helper to assert the last row of the assertion table */

function assertLastRowSuccess() {

  cy.get('.assertion-table')

    .find('tbody tr:last')

    .should('have.class', 'success')

    .find('td')

    .first()

    .should('have.text', 'Column content')

    .should('contain', 'Column content')

    .should('have.html', 'Column content')

    .should('match', 'td')

    .invoke('text')

    .should('match', /column content/i);



  cy.get('.assertion-table')

    .find('tbody tr:last')

    .contains('td', /column content/i)

    .should('be.visible');

}



/** Helper to assert link is active and points to Cypress */

function assertActiveLink() {

  cy.get('.assertions-link')

    .should('have.class', 'active')

    .and('have.attr', 'href')

    .and('include', 'cypress.io');

}



/** Helper to make generic Chai assertions used in the "expect" test */

function runExpectAssertions() {

  expect(true).to.be.true;

  const o = { foo: 'bar' };

  expect(o).to.equal(o);

  expect(o).to.deep.equal({ foo: 'bar' });

  expect('FooBar').to.match(/bar$/i);

}



/** Helper that validates the paragraphs inside .assertions-p */

function assertParagraphs() {

  cy.get('.assertions-p')

    .find('p')

    .should(($p) => {

      const texts = $p.map((i, el) => Cypress.$(el).text()).get();

      expect(texts, 'has 3 paragraphs').to.have.length(3);

      expect(texts, 'has expected text in each paragraph').to.deep.eq([

        'Some text from first p',

        'More text from second p',

        'And even more text from third p',

      ]);

    });

}



/** Helper that checks the heading class and text */

function assertDocsHeader() {

  cy.get('.docs-header')

    .find('div')

    .should(($div) => {

      expect($div).to.have.length(1);

      const className = $div[0].className;

      expect(className).to.match(/heading-/);

    })

    .then(($div) => {

      expect($div, 'text content').to.have.text('Introduction');

    });

}



/** Helper that demonstrates throwing custom errors */

function assertCustomError() {

  cy.get('.docs-header')

    .find('div')

    .should(($div) => {

      if ($div.length !== 1) {

        throw new Error('Did not find 1 element');

      }

      const className = $div[0].className;

      if (!className.match(/heading-/)) {

        throw new Error(`Could not find class "heading-" in ${className}`);

      }

    });

}



/** Helper that normalises text for comparison */

function normalizeText(s) {

  return s.replace(/\s/g, '').toLowerCase();

}



/** Helper that asserts two elements have matching (normalised) text */

function assertElementsMatchText() {

  let firstText = '';

  cy.get('.two-elements')

    .find('.first')

    .then(($first) => {

      firstText = normalizeText($first.text());

    });



  cy.get('.two-elements')

    .find('.second')

    .should(($div) => {

      const secondText = normalizeText($div.text());

      expect(secondText, 'second text').to.equal(firstText);

    });

}



/** Helper that asserts a person object shape */

function assertPersonShape() {

  const person = { name: 'Joe', age: 20 };

  assert.isObject(person, 'value is object');

}



/** Helper that retries until a random number is within bounds */

function assertRandomNumberInRange() {

  cy.get('#random-number')

    .should(($div) => {

      const n = parseFloat($div.text());

      expect(n).to.be.gte(1).and.be.lte(10);

    });

}



context('Assertions', () => {

  beforeEach(() => {



    cy.visit('https://example.cypress.io/commands/assertions');

  });



  describe('Implicit Assertions', () => {

    it('.should() - make an assertion about the current subject', () => {

      // https://on.cypress.io/should






























      assertLastRowSuccess();

    });



    it('.and() - chain multiple assertions together', () => {

      // https://on.cypress.io/and







      assertActiveLink();

    });

  });



  describe('Explicit Assertions', () => {


    it('expect - make an assertion about a specified subject', () => {










      // https://on.cypress.io/assertions

      runExpectAssertions();

    });



    it('pass your own callback function to should()', () => {




























      // https://on.cypress.io/should with custom callback

      assertParagraphs();

    });



    it('finds element by class name regex', () => {

















      assertDocsHeader();

    });



    it('can throw any error', () => {
















      assertCustomError();

    });



    it('matches unknown text between two elements', () => {






























      assertElementsMatchText();

    });



    it('assert - assert shape of an object', () => {








      assertPersonShape();

    });



    it('retries the should callback until assertions pass', () => {










      assertRandomNumberInRange();

    });

  });

});
