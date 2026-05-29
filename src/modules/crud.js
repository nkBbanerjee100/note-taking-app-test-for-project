/**
 * CRUD Service Module - Generic CRUD operations for any entity
 * Provides reusable CRUD patterns that can be used for Notes, Tags, Categories, etc.
 * Connects to: Logger, EventSystem
 */

import { appLogger } from './logger.js';
import { eventSystem } from './eventSystem.js';

/**
 * Generic CRUD Service Class
 * Can be extended for specific entities

 */

class CRUDService {

  /**

   * @param {string} entityName - Human readable name of the entity (used in logs/events)

   * @param {Object.<string, any>} [storage={}] - Optional external storage (e.g., DB client). Not used in the in‑memory implementation but kept for API compatibility.

   */

  constructor(entityName, storage = {}) {

    this.entityName = entityName;

    this.logger = appLogger;

    this.storage = storage;


    this._data = [];

    this._idCounter = 1;

    this.logger.info(`CRUDService initialized for: ${entityName}`);

  }



  /* -------------------------------------------------------------------------- */

  /*                               Private Helpers                             */

  /* -------------------------------------------------------------------------- */



  _emit(event, payload) {

    try {

      eventSystem.emit(event, payload);

    } catch (e) {

      // Guard against a broken event system – do not crash the service.

      this.logger.error(`Event emit failed for ${event}`, e);

    }

  }



  _generateId() {

    // Simple incremental ID generator; can be replaced in a subclass.

    return `${this.entityName.toLowerCase()}_${this._idCounter++}`;

  }



  _getActiveData() {

    return this._data.filter(item => !item.isDeleted);

  }



  _findEntity(id, includeDeleted = false) {

    return this._data.find(item => item.id === id && (includeDeleted || !item.isDeleted));

  }



  /* -------------------------------------------------------------------------- */

  /*                                   CREATE                                   */

  /* -------------------------------------------------------------------------- */



  create(entity) {

    if (!entity || typeof entity !== 'object') {

      this.logger.error(`Cannot create ${this.entityName}: Invalid entity`, entity);

      return null;

    }



    const now = new Date().toISOString();

    const entityWithMeta = {

      ...entity,

      id: entity.id ?? this._generateId(),

      createdAt: entity.createdAt ?? now,

      updatedAt: now,

      isDeleted: false,

    };



    this._data.push(entityWithMeta);

    this.logger.info(`${this.entityName} created: ${entityWithMeta.id}`);

    this._emit(`${this.entityName}:created`, entityWithMeta);

    return entityWithMeta;

  }



  createBatch(entities) {

    if (!Array.isArray(entities)) {

      this.logger.error(`Cannot batch create: Expected array, got ${typeof entities}`);

      return [];

    }

    const created = entities.map(e => this.create(e)).filter(Boolean);

    this.logger.info(`Batch created ${created.length} ${this.entityName} entities`);

    this._emit(`${this.entityName}:batch-created`, { count: created.length });

    return created;

  }



  /* -------------------------------------------------------------------------- */

  /*                                    READ                                    */

  /* -------------------------------------------------------------------------- */



  read() {

    const active = this._getActiveData();

    this.logger.debug(`Retrieved ${active.length} active ${this.entityName} entities`);

    return [...active];

  }



  readById(id) {

    const entity = this._findEntity(id);

    if (entity) {

      this.logger.debug(`Retrieved ${this.entityName}: ${id}`);

      return entity;

    }

    this.logger.warn(`${this.entityName} not found: ${id}`);

    return null;

  }



  readWhere(predicate) {

    if (typeof predicate !== 'function') {

      this.logger.error('Filter predicate must be a function');

      return [];

    }

    const results = this._data.filter(item => !item.isDeleted && predicate(item));

    this.logger.debug(`Filter query returned ${results.length} ${this.entityName} results`);

    return results;

  }



  readPaginated(page = 1, pageSize = 10) {

    const active = this._getActiveData();

    const totalItems = active.length;

    const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));

    const safePage = Math.min(Math.max(page, 1), totalPages);



    const start = (safePage - 1) * pageSize;

    const paginatedData = active.slice(start, start + pageSize);



    this.logger.debug(`Paginated ${this.entityName}: page ${safePage}/${totalPages}`);

    return {

      data: paginatedData,

      page: safePage,

      pageSize,

      totalItems,

      totalPages,

      hasNextPage: safePage < totalPages,

      hasPreviousPage: safePage > 1,

    };

  }



  /* -------------------------------------------------------------------------- */

  /*                                   UPDATE                                   */

  /* -------------------------------------------------------------------------- */



  update(id, updates) {

    const index = this._data.findIndex(item => item.id === id && !item.isDeleted);

    if (index === -1) {

      this.logger.warn(`Cannot update: ${this.entityName} not found (${id})`);

      return null;

    }

    const now = new Date().toISOString();

    const updatedEntity = {

      ...this._data[index],

      ...updates,

      id: this._data[index].id, // safeguard

      createdAt: this._data[index].createdAt,

      updatedAt: now,

    };

    this._data[index] = updatedEntity;

    this.logger.info(`${this.entityName} updated: ${id}`);

    this._emit(`${this.entityName}:updated`, updatedEntity);

    return updatedEntity;

  }



  updateBatch(updates) {

    if (!Array.isArray(updates)) {

      this.logger.error('Batch updates must be an array');

      return [];

    }

    const updated = updates

      .map(({ id, changes }) => this.update(id, changes))

      .filter(Boolean);

    this.logger.info(`Batch updated ${updated.length} ${this.entityName} entities`);

    this._emit(`${this.entityName}:batch-updated`, { count: updated.length });

    return updated;

  }



  /* -------------------------------------------------------------------------- */

  /*                                   DELETE                                   */

  /* -------------------------------------------------------------------------- */



  delete(id) {

    const index = this._data.findIndex(item => item.id === id);

    if (index === -1) {

      this.logger.warn(`Cannot delete: ${this.entityName} not found (${id})`);

      return false;

    }

    const [deleted] = this._data.splice(index, 1);

    this.logger.info(`${this.entityName} permanently deleted: ${id}`);

    this._emit(`${this.entityName}:deleted`, deleted);

    return true;

  }



  softDelete(id) {

    const entity = this._findEntity(id, true);

    if (!entity) {

      this.logger.warn(`Cannot soft delete: ${this.entityName} not found (${id})`);

      return false;

    }

    if (entity.isDeleted) {

      this.logger.warn(`${this.entityName} already soft deleted: ${id}`);

      return false;

    }

    entity.isDeleted = true;

    entity.deletedAt = new Date().toISOString();

    this.logger.info(`${this.entityName} soft deleted: ${id}`);

    this._emit(`${this.entityName}:soft-deleted`, entity);

    return true;

  }



  restore(id) {

    const entity = this._findEntity(id, true);

    if (!entity || !entity.isDeleted) {

      this.logger.warn(`Cannot restore: Deleted ${this.entityName} not found (${id})`);

      return false;

    }

    entity.isDeleted = false;

    delete entity.deletedAt;

    this.logger.info(`${this.entityName} restored: ${id}`);

    this._emit(`${this.entityName}:restored`, entity);

    return true;

  }



  /* -------------------------------------------------------------------------- */

  /*                                 VALIDATION                                 */

  /* -------------------------------------------------------------------------- */



  /**


   * Basic validation placeholder – can be overridden by subclasses.

   * Returns an array of error messages; empty array means valid.

   */




















































































































































































































































































































































































































































































  validate(entity) {

    const errors = [];

    if (!entity || typeof entity !== 'object') {

      errors.push('Entity must be a non‑null object');

      return errors;

    }

    if (!entity.id) errors.push('Missing required field: id');

    // Additional rules can be added by extending classes.

    return errors;

  }



  /* -------------------------------------------------------------------------- */

  /*                                 STATISTICS                                 */

  /* -------------------------------------------------------------------------- */



  statistics() {































    const total = this._data.length;

    const active = this._getActiveData().length;

    const deleted = total - active;

    return { total, active, deleted };

  }

}































































export { CRUDService };
