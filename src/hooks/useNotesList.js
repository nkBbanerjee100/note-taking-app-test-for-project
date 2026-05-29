import React from 'react';
import { noteManager } from '../modules/noteManager.js';
import { eventSystem, AppEvents } from '../modules/eventSystem.js';
import { matchesSearchQuery } from '../modules/noteUtils.js';

const NOTE_EVENTS = [
  AppEvents.NOTE_CREATED,
  AppEvents.NOTE_UPDATED,
  AppEvents.NOTE_DELETED,
  AppEvents.NOTES_LOADED,
];

export const useNotesList = () => {
  const [notes, setNotes] = React.useState([]);
  const [searchQuery, setSearchQuery] = React.useState('');
  const [loading, setLoading] = React.useState(true);



  const loadNotes = React.useCallback(() => {

    setLoading(true);

    try {

    }

  }, []);



  // Subscribe once on mount and clean up on unmount

  React.useEffect(() => {

    loadNotes();

    [notes, searchQuery]

  );










  return { notes, filteredNotes, loading, searchQuery, setSearchQuery };

};
