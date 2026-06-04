describe('note app e2e', () => {



  const clearLocalStorage = () => {

    cy.window().then((win) => {

      win.localStorage.clear();

    });

  };



  beforeEach(() => {

    cy.visit('/');

    clearLocalStorage();

    cy.reload();

  });



  it('creates, updates, filters, and deletes a note', () => {

    cy.contains('No note selected. Create a new one:');





    const typeNote = (title, body) => {

      cy.get('input[placeholder="Note title..."]').clear().type(title);

      cy.get('textarea[placeholder="Start typing..."]').clear().type(body);

    };



    typeNote('Cypress Note', 'End-to-end confidence for note flows.');

    cy.contains('button', 'Create Note').click();


    cy.contains('.note-item-title', 'Cypress Note').should('be.visible');

    cy.contains('button', 'Save').should('be.visible');




    typeNote('Updated Cypress Note', 'End-to-end confidence for note flows.');

    cy.contains('button', 'Save').click();

    cy.contains('.note-item-title', 'Updated Cypress Note').should('be.visible');











    cy.get('input[placeholder="Search notes...