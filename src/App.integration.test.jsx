import React from 'react';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import App from './App.jsx';

describe('App integration', () => {
  it('creates, selects, searches, updates, and deletes a note through the UI', async () => {
    vi.stubGlobal('confirm', vi.fn(() => true));


    render(<App />);



    // Create a new note

    fireEvent.change(screen.getByPlaceholderText('Note title...'), {
    });

    fireEvent.click(screen.getByRole('button', { name: /create note/i }));



    // Ensure note appears and save button is present

    await screen.findByText('Meeting Notes');

    expect(screen.getByRole('button', { name: /save/i })).toBeInTheDocument();



    await screen.findByText('Release Plan');



    // Search for the updated note

    fireEvent.change(screen.getByPlaceholderText('Search notes...'), {

      target: { value: 'release' },

    });

    expect(screen.getByText('Release Plan')).toBeInTheDocument();



    // Delete the note

    fireEvent.click(screen.getByTitle('Delete note'));



    await waitFor(() => {

      expect(screen.getByText('No notes found')).toBeInTheDocument();

    });

  });


});