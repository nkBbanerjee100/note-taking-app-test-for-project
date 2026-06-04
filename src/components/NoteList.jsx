import React from 'react';
import NoteItem from './NoteItem';
import { useNotesList } from '../hooks/useNotesList.js';

import './NoteList.css';



/**

 * NoteList component – displays notes, a search box and loading state.

 * Utilises the useNotesList hook for data and memoises callbacks to avoid

 * unnecessary re‑renders.

 */

function NoteList({ onSelectNote, selectedNoteId }) {


  const {

    notes,

    filteredNotes,

    loading,

    searchQuery,

    setSearchQuery,

  } = useNotesList();




  // Memoised callbacks to keep reference equality between renders.

  const handleSearch = React.useCallback((e) => {
          className="search-input"

          placeholder="Search notes..."

        />


        {notes.length > 0 && (

          <span className="note-count">{filteredNotes.length}</span>

        )}

      </div>

      {loading ? (


        <div style={{ padding: '24px', textAlign: 'center', color: '#999' }}>

          Loading notes...

        </div>

      ) : (

      )}

    </div>

  );


}




export default NoteList;                key={note.id}

                note={note}

        <input

          type="text"

