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


  constructor(entityName) {

    this.entityName = entityName;

    this.logger = appLogger;


    this.data = [];

    this.logger.info(`CRUDService initialized for: ${entityName}`);

  }






  /** Generate a simple incremental id */

  generateId() {

    return `${Date.now()}-${Math.floor(Math.random() * 1000)}`;

  }



  /** CREATE - Add new entity */

  create(entity) {





























    if (!entity || typeof entity !== 'object') {

      this.logger.error(`Cannot create ${this.entityName}: Invalid entity`, entity);

      return null;

    }

    const now = new Date().toISOString();

    const entityWithMeta = {

      ...entity,

      id: entity.id ?? this.generateId(),

      createdAt: entity.createdAt ?? now,

      updatedAt: now,

      isDeleted: false,

    };

    this.data.push(entityWithMeta);

    this.logger.info(`${this.entityName} created: ${entityWithMeta.id}`);

    eventSystem.emit(`${this.entityName}:created`, entityWithMeta);

    return entityWithMeta;

  }






  /** CREATE BATCH - Add multiple entities */

  createBatch(entities) {














    if (!Array.isArray(entities)) {

      this.logger.error(`Cannot batch create: Expected array, got ${typeof entities}`);

      return [];

    }

    const created = entities.map((e) => this.create(e)).filter(Boolean);

    this.logger.info(`Batch created ${created.length} ${this.entityName} entities`);

    eventSystem.emit(`${this.entityName}:batch-created`, { count: created.length });

    return created;

  }






  /** READ - Get all non‑deleted entities */

  read() {







    return this.data.filter((i) => !i.isDeleted);

  }



  /** READ BY ID */

  readById(id) {

    const entity = this.data.find((i) => i.id === id && !i.isDeleted);

    if (!entity) {

      this.logger.warn(`${this.entityName} not found: ${id}`);

    }

    return entity || null;

  }



  /** READ WHERE - predicate filter */

  readWhere(predicate) {

    if (typeof predicate !== 'function') {

      this.logger.error('Filter predicate must be a function');

      return [];

    }

    return this.data.filter((i) => !i.isDeleted && predicate(i));

  }



















  /** READ PAGINATED */

  readPaginated(page = 1, pageSize = 10) {

    const active = this.data.filter((i) => !i.isDeleted);

    const totalItems = active.length;

    const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));

    const safePage = Math.min(Math.max(page, 1), totalPages);

    const start = (safePage - 1) * pageSize;

    const paginated = active.slice(start, start + pageSize);

    return {

      data: paginated,

      page: safePage,

      pageSize,

      totalItems,

      totalPages,

      hasNextPage: safePage < totalPages,

      hasPreviousPage: safePage > 1,

    };

  }



  /** UPDATE */

  update(id, updates) {

    const index = this.data.findIndex((i) => i.id === id && !i.isDeleted);

    if (index === -1) {

      this.logger.warn(`Cannot update: ${this.entityName} not found (${id})`);

      return null;

    }

    const orig = this.data[index];

    const updated = {

      ...orig,

      ...updates,

      id: orig.id,

      createdAt: orig.createdAt,

      updatedAt: new Date().toISOString(),

    };

    this.data[index] = updated;

    this.logger.info(`${this.entityName} updated: ${id}`);

    eventSystem.emit(`${this.entityName}:updated`, updated);

    return updated;

  }


















  /** UPDATE BATCH */

  updateBatch(updates) {

    if (!Array.isArray(updates)) {

      this.logger.error('Batch updates must be an array');

      return [];

    }

    const result = updates

      .map(({ id, changes }) => this.update(id, changes))

      .filter(Boolean);

    this.logger.info(`Batch updated ${result.length} ${this.entityName} entities`);

    eventSystem.emit(`${this.entityName}:batch-updated`, { count: result.length });

    return result;

  }



































  /** HARD DELETE */

  delete(id) {

    const index = this.data.findIndex((i) => i.id === id);

    if (index === -1) {

      this.logger.warn(`Cannot delete: ${this.entityName} not found (${id})`);

      return false;

    }

    const [removed] = this.data.splice(index, 1);

    this.logger.info(`${this.entityName} permanently deleted: ${id}`);

    eventSystem.emit(`${this.entityName}:deleted`, removed);

    return true;

  }































  /** SOFT DELETE */

  softDelete(id) {

    const entity = this.data.find((i) => i.id === id);

    if (!entity) {

      this.logger.warn(`Cannot soft delete: ${this.entityName} not found (${id})`);

      return false;

    }

    entity.isDeleted = true;

    entity.deletedAt = new Date().toISOString();

    this.logger.info(`${this.entityName} soft deleted: ${id}`);

    eventSystem.emit(`${this.entityName}:soft-deleted`, entity);

    return true;

  }














































  /** RESTORE */

  restore(id) {

    const entity = this.data.find((i) => i.id === id && i.isDeleted);

    if (!entity) {

      this.logger.warn(`Cannot restore: Deleted ${this.entityName} not found (${id})`);

      return false;

    }

























































































































































































































































































    entity.isDeleted = false;

    delete entity.deletedAt;

    this.logger.info(`${this.entityName} restored: ${id}`);

    eventSystem.emit(`${this.entityName}:restored`, entity);

    return true;

  }

}































































export { CRUDService };
