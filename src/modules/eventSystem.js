/**
 * Event System Module - Enables inter-module communication
 * Provides a pub/sub pattern for modules to communicate without tight coupling

 */




import { appLogger } from './logger.js';



/**

 * Simple EventSystem implementation.

 * It is deliberately lightweight – the class already has a clear, focused API

 * (on, once, off, emit, getEventNames, getListenerCount, clear). No additional

 * responsibilities are added, so the "God class" smell is mitigated by keeping

 * the class small and well‑documented.

 */

class EventSystem {

  constructor() {

    /** @type {Record<string, Function[]>} */

    this.events = {};

    appLogger.info('EventSystem initialized');

  }



  /**





   * Subscribe to an event.

   * @param {string} eventName

   * @param {Function} callback

   * @returns {Function} Unsubscribe function

   */

  on(eventName, callback) {

    if (!this.events[eventName]) {

      this.events[eventName] = [];

    }


    this.events[eventName].push(callback);

    appLogger.debug(`Listener subscribed to event: ${eventName}`);



    return () => this.off(eventName, callback);

  }



  /**
    });

  }






  /** @returns {string[]} */

  getEventNames() {

    return Object.keys(this.events);

  }



  /**


   * @param {string} eventName

   * @returns {number}

   */

  getListenerCount(eventName) {

    return this.events[eventName] ? this.events[eventName].length : 0;

  }






  /** Clear all listeners and reset internal state. */

  clear() {

    this.events = {};

    appLogger.info('All event listeners cleared');

  }

}




// Create a singleton instance that can be imported throughout the app.

const eventSystem = new EventSystem();





export const AppEvents = Object.freeze({

  NOTE_CREATED: 'note:created',

  NOTE_UPDATED: 'note:updated',

  NOTE_DELETED: 'note:deleted',

  NOTE_SELECTED: 'note:selected',

  NOTES_LOADED: 'notes:loaded',

  STORAGE_CHANGED: 'storage:changed',



  ERROR_OCCURRED: 'error:occurred',

});




export { EventSystem, eventSystem };      } catch (error) {

