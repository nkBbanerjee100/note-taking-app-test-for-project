import React from 'react';
import NoteItem from './NoteItem';
import { useNotesList } from '../hooks/useNotesList.js';
import './NoteList.css';



function NoteList({ onSelectNote, selectedNoteId }) {


  // Retrieve notes data and search handling from the custom hook

  const { notes, filteredNotes, loading, searchQuery, setSearchQuery } = useNotesList();




  // Memoize handleSearch to prevent prop changes; include setSearchQuery as dependency

  const handleSearch = React.useCallback((e) => {

    setSearchQuery(e.target.value);


  }, [setSearchQuery]);



  // Memoize onSelectNote wrapper to prevent recreation on parent updates

  const handleSelectNote = React.useCallback((noteId) => {

      {loading ? (
        <div style={{ padding: '24px', textAlign: 'center', color: '#999' }}>Loading notes...</div>
      ) : (
        <div className="notes-container">
          {filteredNotes.length === 0 ? (
            <div className="empty-state">No notes found</div>
          ) : (
            filteredNotes.map(note => (
              <NoteItem
                key={note.id}
                note={note}
                isSelected={selectedNoteId === note.id}
                onSelect={() => handleSelectNote(note.id)}
              />
            ))
          )}
        </div>
      )}
    </div>
  );

};




export default NoteList;