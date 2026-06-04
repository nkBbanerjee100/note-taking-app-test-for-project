import React from 'react';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import App from './App.jsx';



describe('App integration', () => {

  const typeNote = (title, body) => {

    fireEvent.change(screen.getByPlaceholderText('Note title...'), {

      target: { value: title },

    });

    fireEvent.change(screen.getByPlaceholderText('Start typing...'), {

      target: { value: body },

    });

  };

      target: { value: 'Release Plan' },

    });

    fireEvent.click(screen.getByRole('button', { name: /save/i }));


    await screen.findByText('Release Plan');
    expect(screen.getByText('Release Plan')).toBeInTheDocument();



    fireEvent.click(screen.getByTitle('Delete note'));


    await waitFor(() => {

      expect(screen.getByText('No notes found')).toBeInTheDocument();

    });

  });


});
