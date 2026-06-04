import { beforeEach, describe, expect, it, vi } from 'vitest';
import { noteManager } from './noteManager.js';

import { eventSystem, AppEvents } from './eventSystem.js';



// Helper to create sample notes used in multiple tests

function createSampleNotes() {

  noteManager.createNote('Groceries', 'Milk and bread', ['home']);

  noteManager.createNote('Sprint Notes', 'Discussed release blockers', ['work']);

}


    const listener = vi.fn();

    const unsubscribe = eventSystem.on(AppEvents.NOTE_CREATED, listener);




    const createdNote = noteManager.createNote(

      'Project Plan',

      'Write the testing checklist',

      ['work']

    );



    expect(createdNote).toMatchObject({

      title: 'Project Plan',

      content: 'Write the testing checklist',


      tags: ['work']

  });



  it('updates tag membership and reports aggregate statistics', () => {


    const createdNote = noteManager.createNote(

      'Daily Log',

      'two words',

      ['journal']

      totalNotes: 1,

      totalWords: 2,

      totalCharacters: 'two words'.length,


      totalTags: 1

    });

  });


});
    expect(noteManager.searchNotes('milk')).toHaveLength(1);

    expect(noteManager.searchNotes('release')).toHaveLength(1);

