import React from 'react';
import NoteItem from './NoteItem';
import { useNotesList } from '../hooks/useNotesList.js';
import './NoteList.css';



function NoteList({ onSelectNote, selectedNoteId }) {


  const { notes, filteredNotes, loading, searchQuery, setSearchQuery } = useNotesList();




  const handleSearch = React.useCallback((e) => {

    setSearchQuery(e.target.value);


  }, [setSearchQuery]);



          className="search-input"

          placeholder="Search notes..."

        />


        {notes && notes.length > 0 && <span className="note-count">{filteredNotes.length}</span>}

      </div>

      {loading ? (

        <div style={{ padding: '24px', textAlign: 'center', color: '#999' }}>Loading notes...</div>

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


}




export default NoteList;