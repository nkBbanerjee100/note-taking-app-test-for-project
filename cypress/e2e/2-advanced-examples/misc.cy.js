/// <reference types="cypress" />

context('Misc', () => {
  beforeEach(() => {
    cy.visit('https://example.cypress.io/commands/misc')
  })



  it('cy.exec() - execute a system command', () => {









    // Log platform information

    cy.log(`Platform ${Cypress.platform} architecture ${Cypress.arch}`)






    // Skip on CircleCI Windows builds

    const isCircleOnWindows = Cypress.platform === 'win32' && Cypress.expose('circle')


    if (isCircleOnWindows) {

      cy.log('Skipping test on CircleCI')


      return

    }







  context('Cypress.Screenshot', function () {

    it('cy.screenshot() - take a screenshot', () => {


      cy.screenshot('my-image')

    })

        scale: false,

        disableTimersAndAnimations: true,

        screenshotOnRunFailure: true,



        onBeforeScreenshot() {},

        onAfterScreenshot() {},

      })

    })

  })



  it('cy.wrap() - wrap an object', () => {


    cy.wrap({ foo: 'bar' })

      .should('have.property', 'foo')

      .and('include', 'bar')






      const majorVersion = Number(Cypress.version.split('.')[0])

      const cmd = majorVersion < 15 ? 'pwd' : 'pwd'

      const assertion = majorVersion < 15 ? 'code' : 'exitCode'

      cy.exec(cmd).its(assertion).should('eq', 0)

    }

  })



  it('cy.focused() - get the DOM element that has focus', () => {


    cy.get('.misc-form').find('#name').click()

    cy.focused().should('have.id', 'name')



