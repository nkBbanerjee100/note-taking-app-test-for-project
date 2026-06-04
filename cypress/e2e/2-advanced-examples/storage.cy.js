/// <reference types="cypress" />

context('Local Storage / Session Storage', () => {
  beforeEach(() => {

    cy.visit('https://example.cypress.io/commands/storage')

  })






  const expectLocal = (key, expected) => {

    const assertion = expected === null ? 'to.be.null' : `to.eq('${expected}')`

    cy.then(() => {

      // eslint-disable-next-line no-eval

      expect(localStorage.getItem(key))[eval(assertion)]

    })

  }



  it('cy.clearLocalStorage() - clear all data in localStorage for the current origin', () => {


    cy.get('.ls-btn').click()





    cy.then(() => {

      expectLocal('prop1', 'red')

      expectLocal('prop2', 'blue')

      expectLocal('prop3', 'magenta')

    })



    cy.clearLocalStorage()





    cy.then(() => {

      expectLocal('prop1', null)

      expectLocal('prop2', null)

      expectLocal('prop3', null)

    })



    cy.get('.ls-btn').click()





    cy.then(() => {

      expectLocal('prop1', 'red')

      expectLocal('prop2', 'blue')

      expectLocal('prop3', 'magenta')

    })




    cy.clearLocalStorage('prop1')





    cy.then(() => {

      expectLocal('prop1', null)

      expectLocal('prop2', 'blue')

      expectLocal('prop3', 'magenta')

    })



    cy.get('.ls-btn').click()





    cy.then(() => {

      expectLocal('prop1', 'red')

      expectLocal('prop2', 'blue')

      expectLocal('prop3', 'magenta')

    })




    cy.clearLocalStorage(/prop1|2/)





    cy.then(() => {

      expectLocal('prop1', null)

      expectLocal('prop2', null)

      expectLocal('prop3', 'magenta')

    })

  })



  it('cy.getAllLocalStorage() - get all data in localStorage for all origins', () => {


    cy.get('.ls-btn').click()



    cy.getAllLocalStorage().should((storageMap) => {

      expect(storageMap).to.deep.equal({


        'https://example.cypress.io': {

          prop1: 'red',

          prop2: 'blue',



          prop3: 'magenta'

        }

      })

    })

  })



  it('cy.clearAllLocalStorage() - clear all data in localStorage for all origins', () => {


    cy.get('.ls-btn').click()



    cy.clearAllLocalStorage()





    cy.then(() => {

      expectLocal('prop1', null)

      expectLocal('prop2', null)

      expectLocal('prop3', null)

    })

  })



  it('cy.getAllSessionStorage() - get all data in sessionStorage for all origins', () => {


    cy.get('.ls-btn').click()



    cy.getAllSessionStorage().should((storageMap) => {

      expect(storageMap).to.deep.equal({


        'https://example.cypress.io': {

          prop4: 'cyan',

          prop5: 'yellow',



          prop6: 'black'

        }

      })

    })

  })



  it('cy.clearAllSessionStorage() - clear all data in sessionStorage for all origins', () => {


    cy.get('.ls-btn').click()



    cy.clearAllSessionStorage()





    cy.then(() => {

      ;['prop4', 'prop5', 'prop6'].forEach(k => {

        expect(sessionStorage.getItem(k)).to.be.null

      })

    })

  })


})