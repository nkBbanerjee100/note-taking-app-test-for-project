/// <reference types="cypress" />

context('Network Requests', () => {
  beforeEach(() => {
    cy.visit('https://example.cypress.io/commands/network-requests')

  })







  // Helper functions to keep each test short and focused
        expect(response).to.have.property('headers')

        expect(response).to.have.property('duration')

      })


  }




  const bddRequest = () => {

    cy.request('https://jsonplaceholder.cypress.io/comments')








      .then((response) => {

        // https://on.cypress.io/assertions

        expect(response).property('status').to.equal(200)

        expect(response).property('body').to.have.property('length').and.be.oneOf([500, 501])

        expect(response).to.include.keys('headers', 'duration')

      })

  }






  const queryRequest = () => {

    cy.request({

      url: 'https://jsonplaceholder.cypress.io/comments',





      qs: { postId: 1, id: 3 },

    })










      .its('body')

      .should('be.an', 'array')

      .and('have.length', 1)

      .its('0')

      .should('contain', { postId: 1, id: 3 })

  }


      expect(response && response.body).to.have.property('name', 'Using POST in cy.intercept()')

    })




    // Stub PUT comment

    cy.intercept({
      headers: { 'access-control-allow-origin': '*' },

      delayMs: 500,

    }).as('putComment')

    cy.get('.network-put').click()

    cy.wait('@putComment')

    cy.get('.network-put-comment').should('contain', message)

  }






  it('cy.request() - make an XHR request', basicRequest)




  it('cy.request() - verify response using BDD syntax', bddRequest)






  it('cy.request() with query parameters', queryRequest)



  it('cy.request() - pass result to the second request', chainedRequest)



  it('cy.request() - save response in the shared test context', aliasContextRequest)



  it('cy.intercept() - route responses to matching requests', interceptFlows)

})
        expect(response).property('status').to.equal(201)

        expect(response).property('body').to.contain({ title: 'Cypress Test Runner' })

        expect(response.body).property('id').to.be.a('number').and.to.be.gt(100)

        expect(response.body).property('userId').to.be.a('number')

      })


  }





  const aliasContextRequest = function () {

    cy.request('https://jsonplaceholder.cypress.io/users?_limit=1')



      .its('body').its('0')

      .as('user')

      .then(function () {







        cy.request('POST', 'https://jsonplaceholder.cypress.io/posts', {

          userId: this.user.id,

          title: 'Cypress Test Runner',

          body: 'Fast, easy and reliable testing for anything that runs in a browser.',

        })


          .its('body').as('post')

      })

      .then(function () {




        expect(this.post, 'post has the right user id').property('userId').to.equal(this.user.id)

      })


  }






  const interceptFlows = () => {

    let message = 'whoa, this comment does not exist'




    // GET comment

    cy.intercept('GET', '**/comments/*').as('getComment')




    cy.get('.network-btn').click()



    cy.wait('@getComment').its('response.statusCode').should('be.oneOf', [200, 304])




    // POST comment

    cy.intercept('POST', '**/comments').as('postComment')




    cy.get('.network-post').click()

    cy.wait('@postComment').should(({ request, response }) => {

      expect(request.body).to.include('email')

