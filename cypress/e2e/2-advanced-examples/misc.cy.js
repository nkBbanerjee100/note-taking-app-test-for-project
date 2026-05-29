/// <reference types="cypress" />

context('Misc', () => {
  beforeEach(() => {
    cy.visit('https://example.cypress.io/commands/misc')
  })



  it('cy.exec() - execute a system command', () => {









    cy.log(`Platform ${Cypress.platform} architecture ${Cypress.arch}`)





    const isCircleOnWindows = Cypress.platform === 'win32' && Cypress.expose('circle')










    if (isCircleOnWindows) return cy.log('Skipping test on CircleCI')

    const isShippable = Cypress.platform === 'linux' && Cypress.expose('shippable')










  })



  it('cy.wrap() - wrap an object', () => {


    cy.wrap({ foo: 'bar' })

      .should('have.property', 'foo')

      .and('include', 'bar')

      cy.exec(`print ${Cypress.config('configFile')}`).its('stderr').should('be.empty')

    } else {

      cy.exec(`cat ${Cypress.config('configFile')}`).its('stderr').should('be.empty')

      cy.log(`Cypress version ${Cypress.version}`)









      const major = Number(Cypress.version.split('.')[0])

      const cmd = major < 15 ? 'code' : 'exitCode'

      cy.exec('pwd').its(cmd).should('eq', 0)

    }

  })



  it('cy.focused() - get the DOM element that has focus', () => {


    cy.get('.misc-form').find('#name').click()

    cy.focused().should('have.id', 'name')


    cy.get('.misc-form').find('#description').click()

    cy.focused().should('have.id', 'description')

  })



  context('Cypress.Screenshot', function () {

    it('cy.screenshot() - take a screenshot', () => {


      cy.screenshot('my-image')

    })



