import React from 'react';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import App from './App.jsx';



/** Helper to create a note via UI */

const createNote = async (title, content) => {

  fireEvent.change(screen.getByPlaceholderText('Note title...'), {

    target: { value: title },

  });

  fireEvent.change(screen.getByPlaceholderText('Start typing...'), {

    target: { value: content },

  });

  fireEvent.click(screen.getByRole('button', { name: /create note/i }));

  await screen.findByText(title);

};



/** Helper to edit the first note title */

const editFirstNoteTitle = (newTitle) => {

  fireEvent.change(screen.getAllByPlaceholderText('Note title...')[0], {

    target: { value: newTitle },

  });

  fireEvent.click(screen.getByRole('button', { name: /save/i }));

};



/** Helper to search notes */

const searchNotes = (term) => {

  fireEvent.change(screen.getByPlaceholderText('Search notes...'), {

    target: { value: term },

  });

};



/** Helper to delete the currently selected note */

const deleteCurrentNote = async () => {

  fireEvent.click(screen.getByTitle('Delete note'));

  await waitFor(() => {

    expect(screen.getByText('No notes found')).toBeInTheDocument();

  });

};



describe('App integration', () => {

  it('creates, selects, searches, updates, and deletes a note through the UI', async () => {

    vi.stubGlobal('confirm', vi.fn(() => true));


    render(<App />);












    await createNote('Meeting Notes', 'Capture action items for the release.');

    expect(screen.getByRole('button', { name: /save/i })).toBeInTheDocument();








    editFirstNoteTitle('Release Plan');

    await screen.findByText('Release Plan');






    searchNotes('release');

    expect(screen.getByText('Release Plan')).toBeInTheDocument();








    await deleteCurrentNote();

  });

});
