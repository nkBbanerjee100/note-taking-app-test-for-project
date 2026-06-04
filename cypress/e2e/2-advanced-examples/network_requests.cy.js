/// <reference types="cypress" />



const BASE_URL = 'https://jsonplaceholder.cypress.io';



/** Helper to assert common response properties */

function assertCommonResponse(response) {

  expect(response.status).to.eq(200);

  expect(response.body).to.have.property('length').and.be.oneOf([500, 501]);

  expect(response).to.have.property('headers');

  expect(response).to.have.property('duration');

}



/** Helper to create a post for a given user */

function createPostForUser(userId) {

  return cy.request('POST', `${BASE_URL}/posts`, {

    userId,

    title: 'Cypress Test Runner',

    body: 'Fast, easy and reliable testing for anything that runs in a browser.',

  });

}



context('Network Requests', () => {

  beforeEach(() => {





    cy.visit('https://example.cypress.io/commands/network-requests');

  });



  it('cy.request() - make an XHR request', () => {












    cy.request(`${BASE_URL}/comments`).should(assertCommonResponse);

  });



  it('cy.request() - verify response using BDD syntax', () => {









    cy.request(`${BASE_URL}/comments`).then((response) => {

      expect(response).property('status').to.equal(200);

      expect(response).property('body').to.have.property('length').and.be.oneOf([500, 501]);

      expect(response).to.include.keys('headers', 'duration');

    });

  });



  it('cy.request() with query parameters', () => {



    cy.request({






      url: `${BASE_URL}/comments`,

      qs: { postId: 1, id: 3 },

    })










      .its('body')

      .should('be.an', 'array')

      .and('have.length', 1)

      .its('0')

      .should('contain', { postId: 1, id: 3 });

  });



  it('cy.request() - pass result to the second request', () => {








    cy.request(`${BASE_URL}/users?_limit=1`)

      .its('body.0')

      .then((user) => {








        expect(user).property('id').to.be.a('number');

        return createPostForUser(user.id);

      })



      .then((response) => {
















        expect(response).property('status').to.equal(201);

        expect(response).property('body').to.contain({ title: 'Cypress Test Runner' });

        expect(response.body).property('id').to.be.a('number').and.to.be.gt(100);

        expect(response.body).property('userId').to.be.a('number');

      });

  });



  it('cy.request() - save response in the shared test context', () => {





    cy.request(`${BASE_URL}/users?_limit=1`)

      .its('body.0')

      .as('user')

      .then(function () {













        return createPostForUser(this.user.id).its('body').as('post');

      })

      .then(function () {







        expect(this.post, 'post has the right user id').property('userId').to.equal(this.user.id);

      });

  });



  it('cy.intercept() - route responses to matching requests', () => {


    const notFoundMessage = 'whoa, this comment does not exist';




    // GET comment

    cy.intercept('GET', '**/comments/*').as('getComment');

    cy.get('.network-btn').click();

    cy.wait('@getComment').its('response.statusCode').should('be.oneOf', [200, 304]);





    // POST comment

    cy.intercept('POST', '**/comments').as('postComment');

    cy.get('.network-post').click();

    cy.wait('@postComment').should(({ request, response }) => {

      expect(request.body).to.include('email');

      expect(request.headers).to.have.property('content-type');

      expect(response && response.body).to.have.property('name', 'Using POST in cy.intercept()');

    });



























    // Stub PUT comment with 404

    cy.intercept({ method: 'PUT', url: '**/comments/*' }, {

      statusCode: 404,


      body: { error: notFoundMessage },

      headers: { 'access-control-allow-origin': '*' },

      delayMs: 500,













    }).as('putComment');

    cy.get('.network-put').click();

    cy.wait('@putComment');

    cy.get('.network-put-comment').should('contain', notFoundMessage);

  });

});
