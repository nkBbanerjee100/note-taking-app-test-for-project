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
  constructor(entityName, storage = {}) {
    this.entityName = entityName;
    this.logger = appLogger;
    this.storage = storage;
    this.data = [];
    this.logger.info(`CRUDService initialized for: ${entityName}`);

  }





        return null;

      }




      const entityWithMeta = {

        ...entity,

        id: entity.id || this.generateId(),

        createdAt: entity.createdAt || new Date().toISOString(),

        updatedAt: new Date().toISOString(),


        isDeleted: false,

      };



      this.data.push(entityWithMeta);

      this.logger.info(`${this.entityName} created: ${entityWithMeta.id}`);

      eventSystem.emit(`${this.entityName}:created`, entityWithMeta);


      return entityWithMeta;
        return [];

      }




      const created = entities.map((e) => this.create(e)).filter((e) => e !== null);

      this.logger.info(`Batch created ${created.length} ${this.entityName} entities`);
    }

  }






  /** READ - Get all entities (excluding soft deleted) */

  read() {
    }

  }






  /** READ BY ID - Get specific entity */

  readById(id) {

    try {



      const entity = this.data.find((item) => item.id === id && !item.isDeleted);

      if (entity) {

        this.logger.debug(`Retrieved ${this.entityName}: ${id}`);

        return entity;





      }

      this.logger.warn(`${this.entityName} not found: ${id}`);
    }

  }






  /** READ WITH PAGINATION */

  readPaginated(page = 1, pageSize = 10) {

    try {


      const activeData = this.data.filter((item) => !item.isDeleted);

      const totalItems = activeData.length;



      const totalPages = Math.ceil(totalItems / pageSize) || 1;
        totalItems,

        totalPages,

        hasNextPage: page < totalPages,


        hasPreviousPage: page > 1,
    }

  }






  /** UPDATE - Modify entity */

  update(id, updates) {

    try {



      const index = this.data.findIndex((item) => item.id === id && !item.isDeleted);

      if (index === -1) {

        this.logger.warn(`Cannot update: ${this.entityName} not found (${id})`);

        return null;

    }

  }






  /** UPDATE BATCH - Update multiple entities */

  updateBatch(updates) {

    try {

      if (!Array.isArray(updates)) {

        this.logger.error('Batch updates must be an array');

    }

  }






  /** DELETE - Hard delete (permanent) */

  delete(id) {

    try {



      const index = this.data.findIndex((item) => item.id === id);
    }

  }






  /** SOFT DELETE - Mark as deleted without removing */

  softDelete(id) {

    try {



      const entity = this.data.find((item) => item.id === id);

    }

  }






  /** RESTORE - Restore soft-deleted entity */

  restore(id) {

    try {



      const entity = this.data.find((item) => item.id === id && item.isDeleted);

      if (!entity) {

        this.logger.warn(`Cannot restore: Deleted ${this.entityName} not found (${id})`);




        return false;

      }

      entity.isDeleted = false;

      delete entity.deletedAt;


      this.logger.info(`${this.entityName} restored: ${id}`);

      eventSystem.emit(`${this.entityName}:restored`, entity);



      return true;

    } catch (error) {

      this.logger.error(`Failed to restore ${this.entityName}: ${id}`, error);



















































































      return false;

    }

  }



  /** IMPORT - Bulk import data */

  import(dataArray) {

    try {

      if (!Array.isArray(dataArray)) {

        this.logger.error('Import data must be an array');

        return false;

      }

      dataArray.forEach((item) => this.create(item));

      this.logger.info(`Imported ${dataArray.length} ${this.entityName} records`);

      eventSystem.emit(`${this.entityName}:imported`, { count: dataArray.length });

      return true;

    } catch (error) {

      this.logger.error(`Failed to import ${this.entityName}`, error);

      return false;

    }

  }



  /** VALIDATE - Simple schema validation */

  validate(entity, schema) {

    try {

      if (typeof schema !== 'object' || schema === null) {

        this.logger.error('Invalid schema provided for validation');

        return false;

      }

      for (const [key, type] of Object.entries(schema)) {

        if (typeof entity[key] !== type) {

          this.logger.warn(`Validation failed for ${key}: expected ${type}, got ${typeof entity[key]}`);

          return false;

        }

      }

      this.logger.debug('Entity validation passed');

      return true;

    } catch (error) {

      this.logger.error('Validation error', error);

      return false;

    }

  }



  /** STATISTICS - Simple data statistics */

  statistics() {

    try {

      const total = this.data.length;

      const deleted = this.data.filter((i) => i.isDeleted).length;

      this.logger.debug(`Statistics computed: total=${total}, deleted=${deleted}`);

      return { total, deleted };

    } catch (error) {

      this.logger.error('Failed to compute statistics', error);

      return { total: 0, deleted: 0 };

    }

  }



  /** SEARCH - Simple text search */

  search(term) {

    try {

      if (!term) return [];

      const lower = term.toLowerCase();

      const results = this.data.filter(

        (item) => !item.isDeleted && (item.title?.toLowerCase().includes(lower) || item.content?.toLowerCase().includes(lower))

      );

      this.logger.debug(`Search for "${term}" returned ${results.length} results`);

      return results;

    } catch (error) {



















































































































































      this.logger.error('Search error', error);

      return [];

    }

  }



  /** INTERNAL - Generate unique IDs */

  generateId() {


    return `${this.entityName}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

  }

}































































export { CRUDService };
