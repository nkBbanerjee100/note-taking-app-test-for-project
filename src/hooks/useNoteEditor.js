import { useCallback, useEffect, useRef, useState } from 'react';
import { noteManager } from '../modules/noteManager.js';

import { DEFAULT_NOTE_TITLE } from '../modules/noteUtils.js';



/**

 * Custom hook that manages the state and actions of the note editor.

 * It supports loading an existing note, creating a new one and saving

 * updates to the currently selected note.

 */

export const useNoteEditor = ({ selectedNoteId, onNoteCreated }) => {

  const [text, setText] = useState('');

  const [title, setTitle] = useState('');

  const editorRef = useRef(null);



  // Load note details when a note is selected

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

    }

  }, [selectedNoteId]);




    handleSave,

    handleCreateNew,

  };


};  useEffect(() => {

    editorRef.current?.focus();

  }, []);



  // Save updates to an existing note

  const handleSave = useCallback(() => {

    if (!selectedNoteId) {

      return null;

    }


    return noteManager.updateNote(selectedNoteId, { title, content: text });

  }, [selectedNoteId, title, text]);






  // Create a brand‑new note and notify the parent component

  const handleCreateNew = useCallback(() => {

    const newNote = noteManager.createNote(title || DEFAULT_NOTE_TITLE, text);


    if (newNote && typeof onNoteCreated === 'function') {

      onNoteCreated(newNote.id);

    }

    return newNote;


  }, [onNoteCreated, title, text]);



  return {

    editorRef,

