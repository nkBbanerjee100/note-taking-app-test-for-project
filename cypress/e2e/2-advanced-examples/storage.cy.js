/// <reference types="cypress" />



context('Local Storage / Session Storage', () => {

  const assertLocal = (key, expected) => {

    const actual = localStorage.getItem(key);

    expected === null ? expect(actual).to.be.null : expect(actual).to.eq(expected);

  };



  const verifyAllLocal = (expected) => {

    cy.getAllLocalStorage().should(() => {

      Object.entries(expected).forEach(([k, v]) => assertLocal(k, v));

    });

  };



  beforeEach(() => {






    cy.visit('https://example.cypress.io/commands/storage');

  });



  it('cy.clearLocalStorage() - clear all data in localStorage for the current origin', () => {



    cy.get('.ls-btn').click();

    cy.get('.ls-btn').should(() => {





      assertLocal('prop1', 'red');

      assertLocal('prop2', 'blue');

      assertLocal('prop3', 'magenta');

    });









    cy.clearLocalStorage();

    verifyAllLocal({ prop1: null, prop2: null, prop3: null });




    cy.get('.ls-btn').click();

    cy.get('.ls-btn').should(() => {





      assertLocal('prop1', 'red');

      assertLocal('prop2', 'blue');

      assertLocal('prop3', 'magenta');

    });










    cy.clearLocalStorage('prop1');

    verifyAllLocal({ prop1: null, prop2: 'blue', prop3: 'magenta' });




    cy.get('.ls-btn').click();

    cy.get('.ls-btn').should(() => {





      assertLocal('prop1', 'red');

      assertLocal('prop2', 'blue');

      assertLocal('prop3', 'magenta');

    });











    cy.clearLocalStorage(/prop1|2/);

    verifyAllLocal({ prop1: null, prop2: null, prop3: 'magenta' });

  });



  it('cy.getAllLocalStorage() - get all data in localStorage for all origins', () => {





    cy.get('.ls-btn').click();

    cy.getAllLocalStorage().should((storageMap) => {

      expect(storageMap).to.deep.equal({


        'https://example.cypress.io': {

          prop1: 'red',

          prop2: 'blue',

          prop3: 'magenta',

        },




      });

    });

  });



  it('cy.clearAllLocalStorage() - clear all data in localStorage for all origins', () => {












    cy.get('.ls-btn').click();

    cy.clearAllLocalStorage();

    verifyAllLocal({ prop1: null, prop2: null, prop3: null });

  });



  it('cy.getAllSessionStorage() - get all data in sessionStorage for all origins', () => {





    cy.get('.ls-btn').click();

    cy.getAllSessionStorage().should((storageMap) => {

      expect(storageMap).to.deep.equal({


        'https://example.cypress.io': {

          prop4: 'cyan',

          prop5: 'yellow',

          prop6: 'black',

        },




      });

    });

  });



  it('cy.clearAllSessionStorage() - clear all data in sessionStorage for all origins', () => {






    cy.get('.ls-btn').click();

    cy.clearAllSessionStorage();

    cy.getAllSessionStorage().should(() => {







      expect(sessionStorage.getItem('prop4')).to.be.null;

      expect(sessionStorage.getItem('prop5')).to.be.null;

      expect(sessionStorage.getItem('prop6')).to.be.null;

    });

  });

});