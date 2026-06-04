/// <reference types="cypress" />

context('Assertions', () => {
  beforeEach(() => {
    cy.visit('https://example.cypress.io/commands/assertions')
  })

  describe('Implicit Assertions', () => {
    it('.should() - make an assertion about the current subject', () => {
      // https://on.cypress.io/should
      cy.get('.assertion-table')
        .find('tbody tr:last')
        .should('have.class', 'success')
        .find('td')
        .first()
        // checking the text of the <td> element in various ways
        .should('have.text', 'Column content')
        .should('contain', 'Column content')
        .should('have.html', 'Column content')
        // chai-jquery uses "is()" to check if element matches selector
        .should('match', 'td')
        // to match text content against a regular expression
        // first need to invoke jQuery method text()
        // and then match using regular expression
        .invoke('text')
        .should('match', /column content/i)

      // a better way to check element's text content against a regular expression
      // is to use "cy.contains"
      // https://on.cypress.io/contains
      cy.get('.assertion-table')
        .find('tbody tr:last')
        // finds first <td> element with text content matching regular expression

        .contains('td', /column content/i)

        .should('be.visible')




    })



    it('.and() - chain multiple assertions together', () => {
  describe('Explicit Assertions', () => {

    // https://on.cypress.io/assertions

    it('expect - make an assertion about a specified subject', () => {


      expect(true).to.be.true

      const o = { foo: 'bar' }



      expect(o).to.equal(o)

      expect(o).to.deep.equal({ foo: 'bar' })


      expect('FooBar').to.match(/bar$/i)

    })



    it('pass your own callback function to should()', () => {

    it('finds element by class name regex', () => {

      cy.get('.docs-header')

        .find('div')


        .should(($div) => {

          expect($div).to.have.length(1)


          const className = $div[0].className


        .find('div')

        .should(($div) => {

          if ($div.length !== 1) {


            throw new Error('Did not find 1 element')

          }
    })



    it('matches unknown text between two elements', () => {





      let text







      const normalizeText = (s) => s.replace(/\s/g, '').toLowerCase()



      cy.get('.two-elements')

        .find('.first')

      cy.get('#random-number')

        .should(($div) => {

          const n = parseFloat($div.text())


          expect(n).to.be.gte(1).and.be.lte(10)

        })

    })
        .should(($div) => {


          const secondText = normalizeText($div.text())


          expect(secondText, 'second text').to.equal(text)

        })

    })



    it('assert - assert shape of an object', () => {






      const person = { name: 'Joe', age: 20 }

      assert.isObject(person, 'value is object')

    })



