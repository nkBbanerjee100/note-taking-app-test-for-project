/// <reference types="cypress" />


context('Misc', () => {

  beforeEach(() => {



    cy.visit('https://example.cypress.io/commands/misc');

  });



  // Helper to decide whether the test should be skipped based on CI environment

  const shouldSkip = () => {

    const isCircleOnWindows = Cypress.platform === 'win32' && Cypress.expose('circle');

    const isShippable = Cypress.platform === 'linux' && Cypress.expose('shippable');

    return isCircleOnWindows || isShippable;

  };



  it('cy.exec() - execute a system command', () => {





    cy.log(`Platform ${Cypress.platform} architecture ${Cypress.arch}`);



















        clip: { x: 0, y: 0, width: 200, height: 200 },

        scale: false,

        disableTimersAndAnimations: true,







        screenshotOnRunFailure: true

        // No custom callbacks needed for this test suite

      });

    });

  });



  it('cy.wrap() - wrap an object', () => {


    cy.wrap({ foo: 'bar' })

      .should('have.property', 'foo')




      .and('include', 'bar');

  });

});
      const execCommand = majorVersion < 15 ? 'pwd' : 'pwd'; // command is same, only property differs

      const prop = majorVersion < 15 ? 'code' : 'exitCode';

      cy.exec(execCommand).its(prop).should('eq', 0);

    }
















  });



  it('cy.focused() - get the DOM element that has focus', () => {




    cy.get('.misc-form').find('#name').click();

    cy.focused().should('have.id', 'name');






    cy.get('.misc-form').find('#description').click();

    cy.focused().should('have.id', 'description');

  });



  context('Cypress.Screenshot', function () {

    it('cy.screenshot() - take a screenshot', () => {




      cy.screenshot('my-image');

    });



    it('Cypress.Screenshot.defaults() - change default config of screenshots', function () {

      Cypress.Screenshot.defaults({

