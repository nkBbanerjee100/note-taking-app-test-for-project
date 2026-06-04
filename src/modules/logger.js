/**
 * Logger Module - Centralized logging system for the entire application
 * Provides different log levels and timestamps for monitoring app behavior
 */

const LogLevel = {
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

  formatMessage(level, message) {

    const timestamp = this.getTimestamp();



    return `[${timestamp}] [${this.moduleName}] [${level}] ${message}`;

  }






  /** Store log entry respecting maxLogs */

  storeLog(level, message, data) {


    this.logs.push({

      timestamp: this.getTimestamp(),

      module: this.moduleName,

      level,

      message,










      data,

    });

    if (this.logs.length > this.maxLogs) this.logs.shift();

  }



  debug(message, data = null) {



    const msg = this.formatMessage(LogLevel.DEBUG, message);

    if (this.console) this.console.log(msg, data || '');

    this.storeLog(LogLevel.DEBUG, message, data);

  }



  info(message, data = null) {



    const msg = this.formatMessage(LogLevel.INFO, message);

    if (this.console) this.console.info(msg, data || '');

    this.storeLog(LogLevel.INFO, message, data);

  }



  warn(message, data = null) {



    const msg = this.formatMessage(LogLevel.WARN, message);

    if (this.console) this.console.warn(msg, data || '');

    this.storeLog(LogLevel.WARN, message, data);

  }



  error(message, data = null) {



    const msg = this.formatMessage(LogLevel.ERROR, message);

    if (this.console) this.console.error(msg, data || '');

    this.storeLog(LogLevel.ERROR, message, data);

  }






  getLogs() {

    return [...this.logs];

  }






  clearLogs() {

    this.logs = [];

    this.info('Logs cleared');

  }






  getLogsByLevel(level) {


    return this.logs.filter((log) => log.level === level);

  }






  exportLogs() {

    return JSON.stringify(this.logs, null, 2);

  }
