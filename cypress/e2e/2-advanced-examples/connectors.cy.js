/// <reference types="cypress" />

context('Connectors', () => {
  beforeEach(() => {
    cy.visit('https://example.cypress.io/commands/connectors')
  })



  it('.each() - iterate over an array of elements', () => {


  })



  it('.its() - get properties on the current subject', () => {


    cy.get('.connectors-its-ul>li')


      .its('length')

      .should('be.gt', 2)

  })



  it('.invoke() - invoke a function on the current subject', () => {





  describe('.then()', () => {

    it('invokes a callback function with the current subject', () => {


      cy.get('.connectors-list > li')

        .then(($lis) => {

          expect($lis, '3 items').to.have.length(3)

      cy.wrap(1)

        .then((num) => {

          expect(num).to.equal(1)


          return 2

        })

      cy.wrap(1)

        .then((num) => {

          expect(num).to.equal(1)


        })

        .then((num) => {
      cy.wrap(1)

        .then((num) => {

          expect(num).to.equal(1)




          cy.wrap(2)

        })

        .then((num) => {


          expect(num).to.equal(2)

        })

    })
