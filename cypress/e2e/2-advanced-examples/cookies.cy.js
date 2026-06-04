/// <reference types="cypress" />

context('Cookies', () => {

  beforeEach(() => {

    Cypress.Cookies.debug(true)


    cy.visit('https://example.cypress.io/commands/cookies')




    // clear cookies again after visiting to remove any 3rd party cookies picked up such as cloudflare

    cy.clearCookies()

  })



  const expectCookie = (name, value, extra = {}) => {

    cy.getCookie(name).should('have.property', 'value', value)

    Object.entries(extra).forEach(([prop, exp]) => {

      cy.getCookie(name).should('have.property', prop, exp)

    })

  }



  it('cy.getCookie() - get a browser cookie', () => {


    cy.get('#getCookie .set-a-cookie').click()



    cy.getCookie('token').should('have.property', 'value', '123ABC')

  })



  it('cy.getCookies() - get browser cookies for the current domain', () => {


    cy.getCookies().should('be.empty')


    cy.get('#getCookies .set-a-cookie').click()



    cy.getCookies().should('have.length', 1).should((cookies) => {








      const c = cookies[0]

      expect(c).to.include({ name: 'token', value: '123ABC', httpOnly: false, secure: false })

      expect(c).to.have.property('domain')

      expect(c).to.have.property('path')

    })

  })



  it('cy.getAllCookies() - get all browser cookies', () => {


    cy.getAllCookies().should('be.empty')


    cy.setCookie('key', 'value')

    cy.setCookie('key', 'value', { domain: '.example.com' })



    cy.getAllCookies().should('have.length', 2).should((cookies) => {















      const [c1, c2] = cookies

      expect(c1).to.include({ name: 'key', value: 'value', httpOnly: false, secure: false })

      expect(c1).to.have.property('domain')

      expect(c1).to.have.property('path')

      expect(c2).to.include({ name: 'key', value: 'value', httpOnly: false, secure: false, domain: '.example.com' })

      expect(c2).to.have.property('path')

    })

  })



  it('cy.setCookie() - set a browser cookie', () => {


    cy.getCookies().should('be.empty')


    cy.setCookie('foo', 'bar')



    cy.getCookie('foo').should('have.property', 'value', 'bar')

  })



  it('cy.clearCookie() - clear a browser cookie', () => {


    cy.getCookie('token').should('be.null')


    cy.get('#clearCookie .set-a-cookie').click()


    cy.getCookie('token').should('have.property', 'value', '123ABC')



    cy.clearCookie('token')


    cy.getCookie('token').should('be.null')

  })



  it('cy.clearCookies() - clear browser cookies for the current domain', () => {


    cy.getCookies().should('be.empty')


    cy.get('#clearCookies .set-a-cookie').click()


    cy.getCookies().should('have.length', 1)



    cy.clearCookies()


    cy.getCookies().should('be.empty')

  })



  it('cy.clearAllCookies() - clear all browser cookies', () => {


    cy.getAllCookies().should('be.empty')


    cy.setCookie('key', 'value')

    cy.setCookie('key', 'value', { domain: '.example.com' })


    cy.getAllCookies().should('have.length', 2)



    cy.clearAllCookies()


    cy.getAllCookies().should('be.empty')

  })


})