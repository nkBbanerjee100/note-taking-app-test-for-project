/// <reference types="cypress" />



/** Helper to run a Cypress command chain and assert the final expectation */

function assertChain(chain, expectation) {

  chain.should(expectation);

}



context('Traversal', () => {

  beforeEach(() => {



    cy.visit('https://example.cypress.io/commands/traversal');

  });



  it('.children() - get child DOM elements', () => {






    assertChain(cy.get('.traversal-breadcrumb').children('.active'), 'contain', 'Data');

  });



  it('.closest() - get closest ancestor DOM element', () => {






    assertChain(cy.get('.traversal-badge').closest('ul'), 'have.class', 'list-group');

  });



  it('.eq() - get a DOM element at a specific index', () => {





    assertChain(cy.get('.traversal-list>li').eq(1), 'contain', 'siamese');

  });



  it('.filter() - get DOM elements that match the selector', () => {





    assertChain(cy.get('.traversal-nav>li').filter('.active'), 'contain', 'About');

  });



  it('.find() - get descendant DOM elements of the selector', () => {






    assertChain(cy.get('.traversal-pagination').find('li').find('a'), 'have.length', 7);

  });



  it('.first() - get first DOM element', () => {





    assertChain(cy.get('.traversal-table td').first(), 'contain', '1');

  });



  it('.last() - get last DOM element', () => {





    assertChain(cy.get('.traversal-buttons .btn').last(), 'contain', 'Submit');

  });



  it('.next() - get next sibling DOM element', () => {





    assertChain(cy.get('.traversal-ul').contains('apples').next(), 'contain', 'oranges');

  });



  it('.nextAll() - get all next sibling DOM elements', () => {






    assertChain(cy.get('.traversal-next-all').contains('oranges').nextAll(), 'have.length', 3);

  });



  it('.nextUntil() - get next sibling DOM elements until next el', () => {





    assertChain(cy.get('#veggies').nextUntil('#nuts'), 'have.length', 3);

  });



  it('.not() - remove DOM elements from set of DOM elements', () => {





    assertChain(cy.get('.traversal-disabled .btn').not('[disabled]'), 'not.contain', 'Disabled');

  });



  it('.parent() - get parent DOM element from DOM elements', () => {





    assertChain(cy.get('.traversal-mark').parent(), 'contain', 'Morbi leo risus');

  });



  it('.parents() - get parent DOM elements from DOM elements', () => {





    assertChain(cy.get('.traversal-cite').parents(), 'match', 'blockquote');

  });



  it('.parentsUntil() - get parent DOM elements from DOM elements until el', () => {







    assertChain(

      cy.get('.clothes-nav').find('.active').parentsUntil('.clothes-nav'),

      'have.length',

      2

    );

  });



  it('.prev() - get previous sibling DOM element', () => {





    assertChain(cy.get('.birds').find('.active').prev(), 'contain', 'Lorikeets');

  });



  it('.prevAll() - get all previous sibling DOM elements', () => {





    assertChain(cy.get('.fruits-list').find('.third').prevAll(), 'have.length', 2);

  });



  it('.prevUntil() - get all previous sibling DOM elements until el', () => {





    assertChain(cy.get('.foods-list').find('#nuts').prevUntil('#veggies'), 'have.length', 3);

  });



  it('.siblings() - get all sibling DOM elements', () => {






    assertChain(cy.get('.traversal-pills .active').siblings(), 'have.length', 2);

  });

});
