/// <reference types="cypress" />

context('Local Storage / Session Storage', () => {
  beforeEach(() => {

    cy.visit('https://example.cypress.io/commands/storage')

  })






  const assertLocalProps = (props) => {

    cy.get('.ls-btn').click()

    cy.get('.ls-btn').should(() => {

      Object.entries(props).forEach(([key, value]) => {

        if (value === null) {

          expect(localStorage.getItem(key)).to.be.null

        } else {

      expect(localStorage.getItem('prop3')).to.be.null

    })






      expect(localStorage.getItem('prop3')).to.eq('magenta')

    })







  })



  it('cy.getAllLocalStorage() - get all data in localStorage for all origins', () => {


    cy.get('.ls-btn').click()



    cy.getAllLocalStorage().should((storageMap) => {

  })



  it('cy.clearAllLocalStorage() - clear all data in localStorage for all origins', () => {


    cy.get('.ls-btn').click()


  })



  it('cy.getAllSessionStorage() - get all data in sessionStorage for all origins', () => {


    cy.get('.ls-btn').click()



    cy.getAllSessionStorage().should((storageMap) => {

  })



  it('cy.clearAllSessionStorage() - clear all data in sessionStorage for all origins', () => {


    cy.get('.ls-btn').click()



    cy.clearAllSessionStorage()

    cy.getAllSessionStorage().should(() => {

      expect(sessionStorage.getItem('prop4')).to.be.null
