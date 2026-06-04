import { useCallback, useEffect, useRef, useState } from 'react';
import { noteManager } from '../modules/noteManager.js';

import { DEFAULT_NOTE_TITLE } from '../modules/noteUtils.js';



/**

 * Hook that manages note editing state and actions.

 * @param {{ selectedNoteId?: string, onNoteCreated?: (id: string) => void }} params

 */

export const useNoteEditor = ({ selectedNoteId, onNoteCreated }) => {

  const [text, setText] = useState('');

  const [title, setTitle] = useState('');

  const editorRef = useRef(null);



  // Load selected note when the id changes

  useEffect(() => {

    if (!selectedNoteId) {

      setText('');

      setTitle('');

      return;

    }

    const note = noteManager.getNoteById(selectedNoteId);

    if (note) {

      setText(note.content);

      setTitle(note.title);

    } else {

      // If note not found, clear fields to avoid stale data

      setText('');

      setTitle('');

    }

  }, [selectedNoteId]);


    handleSave,

    handleCreateNew,

  };


};  // Auto‑focus the editor on mount

  useEffect(() => {

    editorRef.current?.focus();

  }, []);



  /** Save updates to the currently selected note */

  const handleSave = useCallback(() => {

    if (!selectedNoteId) {

      return null;

    }


    const updated = noteManager.updateNote(selectedNoteId, { title, content: text });

    return updated;

  }, [selectedNoteId, title, text]);






  /** Create a new note and notify parent via onNoteCreated */

  const handleCreateNew = useCallback(() => {

    const newNote = noteManager.createNote(title || DEFAULT_NOTE_TITLE, text);


    if (newNote && typeof onNoteCreated === 'function') {

      onNoteCreated(newNote.id);

    }

    return newNote;


  }, [onNoteCreated, title, text]);



  return {

    editorRef,

