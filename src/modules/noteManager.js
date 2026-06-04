import { appLogger } from './logger.js';
import { eventSystem, AppEvents } from './eventSystem.js';
import { storage } from './storage.js';
import {
  countWords,
  matchesSearchQuery,
  normalizeNotePayload,
  sortNotesByUpdatedAt,
} from './noteUtils.js';

class NoteManager {
  constructor() {
    this.logger = appLogger;
    eventSystem.on(AppEvents.STORAGE_CHANGED, () => {
      eventSystem.emit(AppEvents.NOTES_LOADED, this.getAllNotes());
    });

  }



  // ---------------------------------------------------------------------------

  // Helpers

  // ---------------------------------------------------------------------------

  generateId() {

    return `note-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

  }



  // ---------------------------------------------------------------------------

  // CRUD

  // ---------------------------------------------------------------------------

  getAllNotes() {

    return sortNotesByUpdatedAt(storage.getNotes());
      updatedAt: now,

    });








    if (!storage.addNote(note)) return null;

    this.logger.info(`Note created: ${note.id}`);

    eventSystem.emit(AppEvents.NOTE_CREATED, note);

    return note;

  }



  updateNote(id, updates = {}) {



    const existing = storage.getNoteById(id);

    if (!existing) {

      this.logger.warn(`Cannot update missing note: ${id}`);
    return deleted;

  }



  // ---------------------------------------------------------------------------

  // Queries

  // ---------------------------------------------------------------------------

  searchNotes(query = '') {

    return this.getAllNotes().filter((note) => matchesSearchQuery(note, query));

  }



  getNotesByTag(tag) {

    const normalizedTag = String(tag).trim().toLowerCase();





    if (!normalizedTag) return [];

    return this.getAllNotes().filter((note) =>


      (note.tags || []).some((t) => t.toLowerCase() === normalizedTag)

    );

  }



  // ---------------------------------------------------------------------------

  // Tag management

  // ---------------------------------------------------------------------------

  addTag(noteId, tag) {



  clearAll() {

    const cleared = storage.clearAllNotes();




    if (cleared) eventSystem.emit(AppEvents.NOTES_LOADED, []);

    return cleared;

  }

}



const noteManager = new NoteManager();




export { NoteManager, noteManager };    return this.updateNote(noteId, {


      tags: (note.tags || []).filter((t) => t.toLowerCase() !== normalizedTag),

    });

  }



  // ---------------------------------------------------------------------------

  // Statistics & maintenance

  // ---------------------------------------------------------------------------

  getStatistics() {

    const notes = this.getAllNotes();



    const allTags = notes.flatMap((n) => n.tags || []);

    return {

      totalNotes: notes.length,



      totalWords: notes.reduce((sum, n) => sum + countWords(n.content), 0),

      totalCharacters: notes.reduce((sum, n) => sum + (n.content || '').length, 0),

      totalTags: new Set(allTags).size,

      lastUpdated: notes[0]?.updatedAt ?? null,

    };

