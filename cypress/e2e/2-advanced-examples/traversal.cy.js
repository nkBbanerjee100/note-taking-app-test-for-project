/// <reference types="cypress" />


context('Traversal', () => {

  beforeEach(() => {



    cy.visit('https://example.cypress.io/commands/traversal');

  });









  const testCases = [

    {

      title: '.children() - get child DOM elements',

      fn: () => {

        cy.get('.traversal-breadcrumb')

          .children('.active')

          .should('contain', 'Data');

      },

    },

    {

      title: '.closest() - get closest ancestor DOM element',

      fn: () => {

        cy.get('.traversal-badge')

          .closest('ul')

          .should('have.class', 'list-group');

      },

    },

    {

      title: '.eq() - get a DOM element at a specific index',

      fn: () => {

        cy.get('.traversal-list>li')

          .eq(1)

          .should('contain', 'siamese');

      },

    },

    {

      title: '.filter() - get DOM elements that match the selector',

      fn: () => {

        cy.get('.traversal-nav>li')

          .filter('.active')

          .should('contain', 'About');

      },

    },

    {

      title: '.find() - get descendant DOM elements of the selector',

      fn: () => {

        cy.get('.traversal-pagination')

          .find('li')

          .find('a')

          .should('have.length', 7);

      },

    },

    {

      title: '.first() - get first DOM element',

      fn: () => {

        cy.get('.traversal-table td')

          .first()

          .should('contain', '1');

      },

    },

    {

      title: '.last() - get last DOM element',

      fn: () => {

        cy.get('.traversal-buttons .btn')

          .last()

          .should('contain', 'Submit');

      },

    },

    {

      title: '.next() - get next sibling DOM element',

      fn: () => {

        cy.get('.traversal-ul')

          .contains('apples')

          .next()

          .should('contain', 'oranges');

      },

    },

    {

      title: '.nextAll() - get all next sibling DOM elements',

      fn: () => {

        cy.get('.traversal-next-all')

          .contains('oranges')

          .nextAll()

          .should('have.length', 3);

      },

    },

    {

      title: '.nextUntil() - get next sibling DOM elements until next el',

      fn: () => {

        cy.get('#veggies')

          .nextUntil('#nuts')

          .should('have.length', 3);

      },

    },

    {

      title: '.not() - remove DOM elements from set of DOM elements',

      fn: () => {

        cy.get('.traversal-disabled .btn')

          .not('[disabled]')

          .should('not.contain', 'Disabled');

      },

    },

    {

      title: '.parent() - get parent DOM element from DOM elements',

      fn: () => {

        cy.get('.traversal-mark')

          .parent()

          .should('contain', 'Morbi leo risus');

      },

    },

    {

      title: '.parents() - get parent DOM elements from DOM elements',

      fn: () => {

        cy.get('.traversal-cite')

          .parents()

          .should('match', 'blockquote');

      },

    },

    {

      title: '.parentsUntil() - get parent DOM elements from DOM elements until el',

      fn: () => {

        cy.get('.clothes-nav')

          .find('.active')

          .parentsUntil('.clothes-nav')

          .should('have.length', 2);

      },

    },

    {

      title: '.prev() - get previous sibling DOM element',

      fn: () => {

        cy.get('.birds')

          .find('.active')

          .prev()

          .should('contain', 'Lorikeets');

      },

    },

    {

      title: '.prevAll() - get all previous sibling DOM elements',

      fn: () => {

        cy.get('.fruits-list')

          .find('.third')

          .prevAll()

          .should('have.length', 2);

      },

    },

    {

      title: '.prevUntil() - get all previous sibling DOM elements until el',

      fn: () => {

        cy.get('.foods-list')

          .find('#nuts')

          .prevUntil('#veggies')

          .should('have.length', 3);

      },

    },

    {

      title: '.siblings() - get all sibling DOM elements',

      fn: () => {

        cy.get('.traversal-pills .active')

          .siblings()

          .should('have.length', 2);

      },

    },

  ];














































































































  testCases.forEach(({ title, fn }) => {

    it(title, fn);

  });

});
