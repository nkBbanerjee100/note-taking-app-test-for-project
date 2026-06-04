import { useCallback, useEffect, useRef, useState } from 'react';
import { noteManager } from '../modules/noteManager.js';
import { DEFAULT_NOTE_TITLE } from '../modules/noteUtils.js';

export const useNoteEditor = ({ selectedNoteId, onNoteCreated }) => {
  const [text, setText] = useState('');
  const [title, setTitle] = useState('');

  const editorRef = useRef(null);



  // Load note when selection changes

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

      onNoteCreated(newNote.id);

    }

    return newNote;


  }, [onNoteCreated, title, text]);



  return {

    editorRef,

    editorRef.current?.focus();

  }, []);



  const handleSave = useCallback(() => {








    if (!selectedNoteId) return null;

    return noteManager.updateNote(selectedNoteId, { title, content: text });

  }, [selectedNoteId, title, text]);



  const handleCreateNew = useCallback(() => {

    const newNote = noteManager.createNote(title || DEFAULT_NOTE_TITLE, text);

