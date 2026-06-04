import React from 'react';
import { useNoteEditor } from '../hooks/useNoteEditor.js';

import './NoteEditor.css';



/**

 * NoteEditor component – renders a form for creating or editing a note.

 * All state handling is delegated to the useNoteEditor hook.

 */

const NoteEditor = ({ selectedNoteId, onNoteCreated }) => {
    handleCreateNew,

  } = useNoteEditor({ selectedNoteId, onNoteCreated });



  const isEditing = Boolean(selectedNoteId);



  return (

    <div className="note-editor">

              className="editor-title-input"

              placeholder="Note title..."

            />


            <button onClick={handleSave} className="save-status">

              💾 Save

            </button>

          </div>

          <textarea

            ref={editorRef}

            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="editor-title-input"
            placeholder="Note title..."
          />
          <textarea
            ref={editorRef}
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="editor-content-textarea"

            placeholder="Start typing..."

          />












          <button

            onClick={handleCreateNew}

            style={{

              padding: '10px 16px',

              backgroundColor: '#667eea',

              color: 'white',

              border: 'none',

              borderRadius: '6px',

              cursor: 'pointer',

              fontWeight: '600',

              fontSize: '14px',

              transition: 'all 0.2s ease',

            }}

          >

            ➕ Create Note

          </button>

        </>

      )}

    </div>

  );

};




export default NoteEditor;