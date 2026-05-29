import React from 'react';
import { useNoteEditor } from '../hooks/useNoteEditor.js';

import './NoteEditor.css';




const CREATE_BUTTON_STYLE = {

  padding: '10px 16px',

  backgroundColor: '#667eea',

  color: 'white',

  border: 'none',

  borderRadius: '6px',

  cursor: 'pointer',
    setText,

    setTitle,

    handleSave,


    handleCreateNew

  } = useNoteEditor({ selectedNoteId, onNoteCreated });



  const renderHeader = () => (

    <div className="editor-header">

      <input

        type="text"

        value={title}

        onChange={(e) => setTitle(e.target.value)}

        className="editor-title-input"

        placeholder="Note title..."

      />

      <button onClick={handleSave} className="save-status">💾 Save</button>

    </div>

  );



  const renderEditor = () => (

    <textarea

            className="editor-title-input"

            placeholder="Note title..."

          />



















          {renderEditor()}

          <button onClick={handleCreateNew} style={CREATE_BUTTON_STYLE}>➕ Create Note</button>

        </>

      )}

    </div>

  );


}



export default NoteEditor;
