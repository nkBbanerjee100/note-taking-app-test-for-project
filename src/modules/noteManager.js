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

  generateId() {
    return `note-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  }

  getAllNotes() {
    return sortNotesByUpdatedAt(storage.getNotes());
  }

  getNoteById(id) {
    return storage.getNoteById(id);
  }

  createNote(title = 'Untitled', content = '', tags = []) {
    const now = new Date().toISOString();
    const note = normalizeNotePayload({
      id: this.generateId(),
      title,
      content,
      tags,
      createdAt: now,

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

      return null;

    }
  }



  getNotesByTag(tag) {






    const normalized = String(tag).trim().toLowerCase();

    if (!normalized) return [];

    return this.getAllNotes().filter((note) =>


      (note.tags || []).some((t) => t.toLowerCase() === normalized)

    );

  }



  addTag(noteId, tag) {

    const note = this.getNoteById(noteId);









  clearAll() {

    const cleared = storage.clearAllNotes();




    if (cleared) eventSystem.emit(AppEvents.NOTES_LOADED, []);

    return cleared;

  }

}
    if (!note) return null;

    const normalized = String(tag).trim().toLowerCase();

    return this.updateNote(noteId, {


      tags: (note.tags || []).filter((t) => t.toLowerCase() !== normalized),

    });

  }



  getStatistics() {

    const notes = this.getAllNotes();



    const allTags = notes.flatMap((n) => n.tags || []);

    return {

      totalNotes: notes.length,



      totalWords: notes.reduce((s, n) => s + countWords(n.content), 0),

      totalCharacters: notes.reduce((s, n) => s + (n.content || '').length, 0),

      totalTags: new Set(allTags).size,

      lastUpdated: notes[0]?.updatedAt ?? null,

    };

