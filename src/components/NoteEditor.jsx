import React from 'react';
import { useNoteEditor } from '../hooks/useNoteEditor.js';
import './NoteEditor.css';

const NoteEditor = ({ selectedNoteId, onNoteCreated }) => {
  const {
    editorRef,
    text,
    title,
    setText,
    setTitle,
    handleSave,
    handleCreateNew,

  } = useNoteEditor({ selectedNoteId, onNoteCreated });



  const renderEditorFields = (

    <>\n      <input\n        type=\"text\"\n        value={title}\n        onChange={(e) => setTitle(e.target.value)}\n        className=\"editor-title-input\"\n        placeholder=\"Note title...\"\n      />\n      <textarea\n        ref={editorRef}\n        value={text}\n        onChange={(e) => setText(e.target.value)}\n        className=\"editor-content-textarea\"\n        placeholder=\"Start typing...\"\n      />\n    </>

  );



  return (

    <div className="note-editor">

      {selectedNoteId ? (

        <>

          <div className="editor-header">








            {renderEditorFields}

            <button onClick={handleSave} className="save-status">💾 Save</button>

          </div>








        </>

      ) : (

        <>

          <h2>No note selected. Create a new one:</h2>


























          {renderEditorFields}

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