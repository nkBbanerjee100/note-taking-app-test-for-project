/**
 * Logger Module - Centralized logging system for the entire application
 * Provides different log levels and timestamps for monitoring app behavior
 */

const LogLevel = {
  DEBUG: 'DEBUG',
  INFO: 'INFO',
  WARN: 'WARN',
  ERROR: 'ERROR'
};

class Logger {
  constructor(moduleName = 'App') {
    this.moduleName = moduleName;
    this.logs = [];
    this.maxLogs = 100;
    this.console = typeof console !== 'undefined' ? console : null;

  }






  /** Generate timestamp in HH:MM:SS format */

  getTimestamp() {



    return new Date().toLocaleTimeString();

  }



      message,

      data

    };


    this.logs.push(logEntry);


    // Keep logs array at maxLogs size

    if (this.logs.length > this.maxLogs) {

      this.logs.shift();

    }

  }







  /** Internal unified log handler */

  _log(level, message, data = null) {

    const formatted = this.formatMessage(level, message, data);

    if (this.console) {

      const consoleMethod = {

        [LogLevel.DEBUG]: 'log',

        [LogLevel.INFO]: 'info',

        [LogLevel.WARN]: 'warn',

        [LogLevel.ERROR]: 'error'

      }[level];

      this.console[consoleMethod](formatted.baseMsg, data || '');

    }

    this.storeLog(level, message, data);

  }








  debug(message, data = null) { this._log(LogLevel.DEBUG, message, data); }

  info(message, data = null) { this._log(LogLevel.INFO, message, data); }

  warn(message, data = null) { this._log(LogLevel.WARN, message, data); }

  error(message, data = null) { this._log(LogLevel.ERROR, message, data); }








  /** Get all stored logs */

  getLogs() { return [...this.logs]; }



















  /** Clear stored logs */

  clearLogs() {

    this.logs = [];

    this.info('Logs cleared');

  }









  /** Get logs by level */

  getLogsByLevel(level) { return this.logs.filter(log => log.level === level); }









  /** Export logs as JSON */

  exportLogs() { return JSON.stringify(this.logs, null, 2); }

}



// Create app-wide logger instance

const appLogger = new Logger('AppLogger');




export { Logger, LogLevel, appLogger };