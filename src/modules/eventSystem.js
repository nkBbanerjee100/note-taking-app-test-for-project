/**
 * Event System Module - Enables inter-module communication
 * Provides a pub/sub pattern for modules to communicate without tight coupling

 */




import { appLogger } from './logger.js';



class EventSystem {

  constructor() {

   * @returns {function} Unsubscribe function
   */
  on(eventName, callback) {
    if (!this.events[eventName]) {

      this.events[eventName] = [];

    }


    this.events[eventName].push(callback);

    appLogger.debug(`Listener subscribed to event: ${eventName}`);



      callback(data);

      this.off(eventName, wrappedCallback);

    };


    this.on(eventName, wrappedCallback);
   */

  off(eventName, callback) {

    if (!this.events[eventName]) return;



   * Emit an event

   */

  emit(eventName, data = null) {


    const listeners = this.events[eventName];

    if (!listeners || listeners.length === 0) {

      appLogger.debug(`No listeners for event: ${eventName}`);

      return;

    }


    appLogger.debug(`Event emitted: ${eventName}`, data);



    listeners.forEach((callback) => {

      try {

        callback(data);

      } catch (error) {

  }

  /**
   * Remove all listeners
   */
  clear() {
    this.events = {};
    appLogger.info('All event listeners cleared');
  }
}

// Create global event system instance
const eventSystem = new EventSystem();

// Define event constants for better maintainability
export const AppEvents = {
  NOTE_CREATED: 'note:created',
  NOTE_UPDATED: 'note:updated',
  NOTE_DELETED: 'note:deleted',
  NOTE_SELECTED: 'note:selected',

  NOTES_LOADED: 'notes:loaded',

  STORAGE_CHANGED: 'storage:changed',


  ERROR_OCCURRED: 'error:occurred',

};




export { EventSystem, eventSystem };