/// <reference types="cypress" />

context('Misc', () => {
  beforeEach(() => {
    cy.visit('https://example.cypress.io/commands/misc')

  })



  const isCircleOnWindows = Cypress.platform === 'win32' && Cypress.expose('circle')

  const isShippable = Cypress.platform === 'linux' && Cypress.expose('shippable')



  const execCommand = (cmd) => {

    return cy.exec(cmd)

  }



  it('cy.exec() - execute a system command', () => {









    cy.log(`Platform ${Cypress.platform} architecture ${Cypress.arch}`)








    if (isCircleOnWindows) {

      cy.log('Skipping test on CircleCI')


      return

    }






  context('Cypress.Screenshot', function () {

    it('cy.screenshot() - take a screenshot', () => {


      cy.screenshot('my-image')

    })




    execCommand('echo Jane Lane')

      .its('stdout').should('contain', 'Jane Lane')

  })



  it('cy.wrap() - wrap an object', () => {


    cy.wrap({ foo: 'bar' })

      .should('have.property', 'foo')

      .and('include', 'bar')

      execCommand(`cat ${Cypress.config('configFile')}`)

        .its('stderr').should('be.empty')



      cy.log(`Cypress version ${Cypress.version}`)








      const majorVersion = Number(Cypress.version.split('.')[0])

      const execPwd = () => execCommand('pwd')

      if (majorVersion < 15) {

        execPwd().its('code').should('eq', 0)

      } else {

        execPwd().its('exitCode').should('eq', 0)

      }

    }

  })



  it('cy.focused() - get the DOM element that has focus', () => {


    cy.get('.misc-form').find('#name').click()

    cy.focused().should('have.id', 'name')



