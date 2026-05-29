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





    if (!storage.addNote(note)) {

      return null;

    }



      return null;

    }








    const merged = { ...existingNote, ...updates, updatedAt: new Date().toISOString() };

    const updatedNote = normalizeNotePayload(merged);





    if (!storage.updateNote(id, updatedNote)) {

      return null;

    }





  getNotesByTag(tag) {

    const normalizedTag = String(tag).trim().toLowerCase();





    if (!normalizedTag) return [];

    return this.getAllNotes().filter((note) =>


      (note.tags || []).some((t) => t.toLowerCase() === normalizedTag)

    );

  }



  addTag(noteId, tag) {

    const note = this.getNoteById(noteId);








    if (!note) return null;

    return this.updateNote(noteId, { tags: [...(note.tags || []), tag] });

  }



  removeTag(noteId, tag) {



const noteManager = new NoteManager();




export { NoteManager, noteManager };    const normalizedTag = String(tag).trim().toLowerCase();

    return this.updateNote(noteId, {


      tags: (note.tags || []).filter((t) => t.toLowerCase() !== normalizedTag),

    });

  }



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

