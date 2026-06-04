/// <reference types="cypress" />



/**

 * Helper to log each element during iteration.

 */

function logEach($el, index, $list) {

  console.log($el, index, $list);

}



/**

 * Helper to assert list items contain expected text.

 */

function assertListItems($lis) {

  expect($lis, '3 items').to.have.length(3);

  expect($lis.eq(0), 'first item').to.contain('Walk the dog');

  expect($lis.eq(1), 'second item').to.contain('Feed the cat');

  expect($lis.eq(2), 'third item').to.contain('Write JavaScript');

}



context('Connectors', () => {

  beforeEach(() => {



    cy.visit('https://example.cypress.io/commands/connectors');

  });



  it('.each() - iterate over an array of elements', () => {

    // https://on.cypress.io/each






    cy.get('.connectors-each-ul>li').each(logEach);

  });



  it('.its() - get properties on the current subject', () => {

    // https://on.cypress.io/its

    cy.get('.connectors-its-ul>li')


      .its('length')



      .should('be.gt', 2);

  });



  it('.invoke() - invoke a function on the current subject', () => {

    // our div is hidden in our script.js

    // $('.connectors-div').hide()


    cy.get('.connectors-div').should('be.hidden');



    // https://on.cypress.io/invoke

    // call the jquery method 'show' on the 'div.container'


    cy.get('.connectors-div').invoke('show');





    cy.get('.connectors-div').should('be.visible');

  });



  it('.spread() - spread an array as individual args to callback function', () => {

    // https://on.cypress.io/spread


    const arr = ['foo', 'bar', 'baz'];



    cy.wrap(arr).spread((foo, bar, baz) => {






      expect(foo).to.eq('foo');

      expect(bar).to.eq('bar');

      expect(baz).to.eq('baz');

    });

  });



  describe('.then()', () => {

    it('invokes a callback function with the current subject', () => {

      // https://on.cypress.io/then









      cy.get('.connectors-list > li').then(assertListItems);

    });



    it('yields the returned value to the next command', () => {

      cy.wrap(1)

        .then((num) => {




          expect(num).to.equal(1);

          return 2;

        })

        .then((num) => {




          expect(num).to.equal(2);

        });

    });



    it('yields the original subject without return', () => {

      cy.wrap(1)

        .then((num) => {



          expect(num).to.equal(1);

          // no explicit return keeps the original subject

        })

        .then((num) => {





          expect(num).to.equal(1);

        });

    });



    it('yields the value yielded by the last Cypress command inside', () => {

      cy.wrap(1)

        .then((num) => {






          expect(num).to.equal(1);

          // running a Cypress command; its yielded value will be passed on

          cy.wrap(2);

        })

        .then((num) => {







          expect(num).to.equal(2);

        });

    });

  });

});