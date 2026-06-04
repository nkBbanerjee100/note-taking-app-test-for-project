describe('note app e2e', () => {

  beforeEach(() => {


    cy.visit('/')

    cy.window().then((win) => {





      win.localStorage.clear()

    })

    cy.reload()

  })



  const createNote = (title, body) => {

    cy.get('input[placeholder="Note title..."]').type(title)

    cy.get('textarea[placeholder="Start typing..."]').type(body)

    cy.contains('button', 'Create Note').click()

  }



  it('creates, updates, filters, and deletes a note', () => {


    cy.contains('No note selected. Create a new one:')






    createNote('Cypress Note', 'End-to-end confidence for note flows.')





    cy.contains('.note-item-title', 'Cypress Note').should('be.visible')

    cy.contains('button', 'Save').should('be.visible')






    // Update title

    cy.get('input[placeholder="Note title..."]').clear().type('Updated Cypress Note')

    cy.contains('button', 'Save').click()

    cy.contains('.note-item-title', 'Updated Cypress Note').should('be.visible')





    // Filter

    cy.get('input[placeholder="Search notes..."]').type('updated')

    cy.contains('.note-item-title', 'Updated Cypress Note').should('be.visible')








    // Delete

    cy.on('window:confirm', () => true)

    cy.get('.delete-btn').click()

    cy.contains('No notes found').should('be.visible')

  })

})
