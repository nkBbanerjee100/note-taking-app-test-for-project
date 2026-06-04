// src/modules/crud.js

/**

 * CRUD Service Module - Generic CRUD operations for any entity

 * Provides reusable CRUD patterns that can be used for Notes, Tags, Categories, etc.

import { eventSystem } from './eventSystem.js';



/**



 * Helper to generate a simple unique identifier.

 * In a real‑world app you'd likely use a library like uuid.

 */

function generateId() {

  return '_' + Math.random().toString(36).substr(2, 9);

}



/**

 * Generic CRUD Service Class – can be extended for specific entities.

 * All public methods return values that are easy to test and the class emits

 * domain events via the shared event system.

 */

class CRUDService {

  constructor(entityName, storage = {}) {

    this.entityName = entityName;

    this.logger = appLogger;



    this.storage = storage; // placeholder for future persistence layer

    this._data = [];

    this.logger.info(`CRUDService initialized for: ${entityName}`);

  }






  /*** Private utilities ***/

  _now() {

    return new Date().toISOString();

  }



  _findIndex(id, includeDeleted = false) {

    return this._data.findIndex(

      (item) => item.id === id && (includeDeleted || !item.isDeleted)

    );

  }



  _emit(event, payload) {

    eventSystem.emit(event, payload);

  }



  /** CREATE – add a new entity ***/

  create(entity) {





























    if (!entity || typeof entity !== 'object') {

      this.logger.error(`Cannot create ${this.entityName}: Invalid entity`, entity);

      return null;

    }








    const now = this._now();

    const entityWithMeta = {

      ...entity,

      id: entity.id ?? generateId(),

      createdAt: entity.createdAt ?? now,

      updatedAt: now,

      isDeleted: false,

    };



    this._data.push(entityWithMeta);

    this.logger.info(`${this.entityName} created: ${entityWithMeta.id}`);

    this._emit(`${this.entityName}:created`, entityWithMeta);

    return entityWithMeta;

  }



  /** CREATE BATCH – add multiple entities ***/

  createBatch(entities) {














    if (!Array.isArray(entities)) {

      this.logger.error(`Cannot batch create: Expected array, got ${typeof entities}`);

      return [];

    }






    const created = entities.map((e) => this.create(e)).filter(Boolean);

    this.logger.info(`Batch created ${created.length} ${this.entityName} entities`);

    this._emit(`${this.entityName}:batch-created`, { count: created.length });

    return created;

  }



  /** READ – get all non‑deleted entities ***/

  read() {







    return this._data.filter((item) => !item.isDeleted);

  }



  /** READ BY ID ***/

  readById(id) {

    const entity = this._data.find((item) => item.id === id && !item.isDeleted);

    if (!entity) {

      this.logger.warn(`${this.entityName} not found: ${id}`);

      return null;

    }

    return entity;

  }



  /** READ WHERE – filter with a predicate ***/

  readWhere(predicate) {

    if (typeof predicate !== 'function') {

      this.logger.error('Filter predicate must be a function');

      return [];

    }



















    return this._data.filter((item) => !item.isDeleted && predicate(item));

  }



  /** READ PAGINATED ***/

  readPaginated(page = 1, pageSize = 10) {

    const active = this._data.filter((i) => !i.isDeleted);

    const totalItems = active.length;

    const totalPages = Math.ceil(totalItems / pageSize) || 1;



    if (page < 1 || page > totalPages) {

      this.logger.warn(`Invalid page number: ${page} (total pages: ${totalPages})`);

      return { data: [], page, pageSize, totalItems, totalPages };

    }



    const start = (page - 1) * pageSize;

    const data = active.slice(start, start + pageSize);



    return {

      data,

      page,

      pageSize,

      totalItems,

      totalPages,

      hasNextPage: page < totalPages,

      hasPreviousPage: page > 1,

    };

  }



  /** UPDATE – modify an existing entity ***/

  update(id, updates) {

    const idx = this._findIndex(id);

    if (idx === -1) {

      this.logger.warn(`Cannot update: ${this.entityName} not found (${id})`);

      return null;

    }


















    const original = this._data[idx];

    const updated = {

      ...original,

      ...updates,

      id: original.id, // protect id

      createdAt: original.createdAt,

      updatedAt: this._now(),

    };

    this._data[idx] = updated;

    this.logger.info(`${this.entityName} updated: ${id}`);

    this._emit(`${this.entityName}:updated`, updated);

    return updated;

  }



  /** UPDATE BATCH ***/

  updateBatch(updates) {

    if (!Array.isArray(updates)) {

      this.logger.error('Batch updates must be an array');

      return [];

    }
































































































    const result = updates

      .map(({ id, changes }) => this.update(id, changes))

      .filter(Boolean);

    this.logger.info(`Batch updated ${result.length} ${this.entityName} entities`);

    this._emit(`${this.entityName}:batch-updated`, { count: result.length });

    return result;

  }



  /** DELETE – hard delete ***/

  delete(id) {
















    const idx = this._findIndex(id, true);

    if (idx === -1) {

      this.logger.warn(`Cannot delete: ${this.entityName} not found (${id})`);

      return false;

    }






    const [removed] = this._data.splice(idx, 1);

    this.logger.info(`${this.entityName} permanently deleted: ${id}`);

    this._emit(`${this.entityName}:deleted`, removed);

    return true;

  }



  /** SOFT DELETE – mark as deleted ***/

  softDelete(id) {


















    const entity = this._data.find((item) => item.id === id && !item.isDeleted);

    if (!entity) {

      this.logger.warn(`Cannot soft delete: ${this.entityName} not found (${id})`);

      return false;

    }






    entity.isDeleted = true;

    entity.deletedAt = this._now();

    this.logger.info(`${this.entityName} soft deleted: ${id}`);

    this._emit(`${this.entityName}:soft-deleted`, entity);

    return true;

  }



  /** RESTORE – undo a soft delete ***/

  restore(id) {


























































    const entity = this._data.find((item) => item.id === id && item.isDeleted);

    if (!entity) {

      this.logger.warn(`Cannot restore: Deleted ${this.entityName} not found (${id})`);

      return false;

    }
































































































































































    delete entity.isDeleted;

    delete entity.deletedAt;

    entity.updatedAt = this._now();

    this.logger.info(`${this.entityName} restored: ${id}`);

    this._emit(`${this.entityName}:restored`, entity);

    return true;

  }



  /** STATISTICS – basic count information ***/

  statistics() {































    const total = this._data.length;

    const active = this._data.filter((i) => !i.isDeleted).length;

    const deleted = total - active;

    return { total, active, deleted };

  }

}































































export { CRUDService, generateId };
