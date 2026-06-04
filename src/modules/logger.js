// src/modules/logger.js

/**

 * Logger Module - Centralized logging system for the entire application

 * Provides different log levels and timestamps for monitoring app behavior
  DEBUG: 'DEBUG',

  INFO: 'INFO',

  WARN: 'WARN',


  ERROR: 'ERROR',

};

    this.console = typeof console !== 'undefined' ? console : null;

  }






  /** Generate timestamp in HH:MM:SS format */

  getTimestamp() {



    return new Date().toLocaleTimeString();

  }







  /** Format log message */

  formatMessage(level, message, data) {

    const timestamp = this.getTimestamp();

    const baseMsg = `[${timestamp}] [${this.moduleName}] [${level}] ${message}`;

    return { baseMsg, timestamp, data };

  }






  /** Store log in memory, respecting maxLogs */

  storeLog(level, message, data) {


    const entry = {

      timestamp: this.getTimestamp(),

      module: this.moduleName,

      level,

      message,


      data,

    };








    this.logs.push(entry);

    if (this.logs.length > this.maxLogs) this.logs.shift();

  }



  debug(message, data = null) {



    const { baseMsg } = this.formatMessage(LogLevel.DEBUG, message, data);

    if (this.console) this.console.log(baseMsg, data ?? '');

    this.storeLog(LogLevel.DEBUG, message, data);

  }



  info(message, data = null) {



    const { baseMsg } = this.formatMessage(LogLevel.INFO, message, data);

    if (this.console) this.console.info(baseMsg, data ?? '');

    this.storeLog(LogLevel.INFO, message, data);

  }



  warn(message, data = null) {



    const { baseMsg } = this.formatMessage(LogLevel.WARN, message, data);

    if (this.console) this.console.warn(baseMsg, data ?? '');

    this.storeLog(LogLevel.WARN, message, data);

  }



  error(message, data = null) {



    const { baseMsg } = this.formatMessage(LogLevel.ERROR, message, data);

    if (this.console) this.console.error(baseMsg, data ?? '');

    this.storeLog(LogLevel.ERROR, message, data);

  }






  /** Retrieve a copy of stored logs */

  getLogs() {

    return [...this.logs];

  }






  /** Clear stored logs */

  clearLogs() {

    this.logs = [];

    this.info('Logs cleared');

  }






  /** Get logs filtered by level */

  getLogsByLevel(level) {


    return this.logs.filter((log) => log.level === level);

  }






  /** Export logs as pretty‑printed JSON */

  exportLogs() {

    return JSON.stringify(this.logs, null, 2);

  }

}




const appLogger = new Logger('AppLogger');



export { Logger, LogLevel, appLogger };
