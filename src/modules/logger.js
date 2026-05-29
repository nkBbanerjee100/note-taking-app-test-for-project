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






  getTimestamp() {



    return new Date().toLocaleTimeString();

  }






  formatMessage(level, message, data = null) {

    const timestamp = this.getTimestamp();

    const baseMsg = `[${timestamp}] [${this.moduleName}] [${level}] ${message}`;

    return { baseMsg, timestamp, data };

  }






  storeLog(level, message, data) {


    this.logs.push({

      timestamp: this.getTimestamp(),

      module: this.moduleName,

      level,

      message,

      data









    });

    if (this.logs.length > this.maxLogs) this.logs.shift();

  }







  log(level, message, data = null) {

    const formatted = this.formatMessage(level, message, data);

    const method = level.toLowerCase() === 'debug' ? 'log' : level.toLowerCase();

    

    if (this.console && this.console[method]) {

      this.console[method](formatted.baseMsg, data || '');

    } else if (this.console) {

      this.console.log(formatted.baseMsg, data || '');

    }

    this.storeLog(level, message, data);

  }







  debug(msg, data) { this.log(LogLevel.DEBUG, msg, data); }

  info(msg, data) { this.log(LogLevel.INFO, msg, data); }

  warn(msg, data) { this.log(LogLevel.WARN, msg, data); }

  error(msg, data) { this.log(LogLevel.ERROR, msg, data); }



  getLogs() { return [...this.logs]; }

  clearLogs() { 

    this.logs = []; 

    this.info('Logs cleared'); 

  }










































  getLogsByLevel(level) { return this.logs.filter(log => log.level === level); }

  exportLogs() { return JSON.stringify(this.logs, null, 2); }

}




const appLogger = new Logger('AppLogger');



export { Logger, LogLevel, appLogger };