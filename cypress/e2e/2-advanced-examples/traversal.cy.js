/// <reference types="cypress" />

context('Traversal', () => {
  beforeEach(() => {
    cy.visit('https://example.cypress.io/commands/traversal')

  })









  const runTest = (description, selector, action, assertion) => {

    it(description, () => {

      const chain = cy.get(selector)

      const result = action(chain)

      assertion(result)

    })

  }









  runTest('.children() - get child DOM elements', '.traversal-breadcrumb',

    (el) => el.children('.active'),

    (res) => res.should('contain', 'Data'))








  runTest('.closest() - get closest ancestor DOM element', '.traversal-badge',

    (el) => el.closest('ul'),

    (res) => res.should('have.class', 'list-group'))








  runTest('.eq() - get a DOM element at a specific index', '.traversal-list>li',

    (el) => el.eq(1),

    (res) => res.should('contain', 'siamese'))









  runTest('.filter() - get DOM elements that match the selector', '.traversal-nav>li',

    (el) => el.filter('.active'),

    (res) => res.should('contain', 'About'))








  runTest('.find() - get descendant DOM elements of the selector', '.traversal-pagination',

    (el) => el.find('li').find('a'),

    (res) => res.should('have.length', 7))








  runTest('.first() - get first DOM element', '.traversal-table td',

    (el) => el.first(),

    (res) => res.should('contain', '1'))








  runTest('.last() - get last DOM element', '.traversal-buttons .btn',

    (el) => el.last(),

    (res) => res.should('contain', 'Submit'))









  runTest('.next() - get next sibling DOM element', '.traversal-ul',

    (el) => el.contains('apples').next(),

    (res) => res.should('contain', 'oranges'))








  runTest('.nextAll() - get all next sibling DOM elements', '.traversal-next-all',

    (el) => el.contains('oranges').nextAll(),

    (res) => res.should('have.length', 3))








  runTest('.nextUntil() - get next sibling DOM elements until next el', '#veggies',

    (el) => el.nextUntil('#nuts'),

    (res) => res.should('have.length', 3))








  runTest('.not() - remove DOM elements from set of DOM elements', '.traversal-disabled .btn',

    (el) => el.not('[disabled]'),

    (res) => res.should('not.contain', 'Disabled'))








  runTest('.parent() - get parent DOM element from DOM elements', '.traversal-mark',

    (el) => el.parent(),

    (res) => res.should('contain', 'Morbi leo risus'))










  runTest('.parents() - get parent DOM elements from DOM elements', '.traversal-cite',

    (el) => el.parents(),

    (res) => res.should('match', 'blockquote'))








  runTest('.parentsUntil() - get parent DOM elements from DOM elements until el', '.clothes-nav',

    (el) => el.find('.active').parentsUntil('.clothes-nav'),

    (res) => res.should('have.length', 2))








  runTest('.prev() - get previous sibling DOM element', '.birds',

    (el) => el.find('.active').prev(),

    (res) => res.should('contain', 'Lorikeets'))








  runTest('.prevAll() - get all previous sibling DOM elements', '.fruits-list',

    (el) => el.find('.third').prevAll(),

    (res) => res.should('have.length', 2))








  runTest('.prevUntil() - get all previous sibling DOM elements until el', '.foods-list',

    (el) => el.find('#nuts').prevUntil('#veggies'),

    (res) => res.should('have.length', 3))



  runTest('.siblings() - get all sibling DOM elements', '.traversal-pills .active',

    (el) => el.siblings(),

    (res) => res.should('have.length', 2))

})
