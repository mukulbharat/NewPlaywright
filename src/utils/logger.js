const fs = require('fs');
const path = require('path');
const config = require('../config/config');

class Logger {
  constructor() {
    this.logFile = path.join(config.logging.path, `test-${Date.now()}.log`);
    this.initializeLogFile();
  }

  initializeLogFile() {
    if (!fs.existsSync(config.logging.path)) {
      fs.mkdirSync(config.logging.path, { recursive: true });
    }
    fs.writeFileSync(this.logFile, `Log Started: ${new Date().toISOString()}\n`);
  }

  log(level, message) {
    if (!config.logging.enabled) return;

    const timestamp = new Date().toISOString();
    const logMessage = `[${timestamp}] [${level.toUpperCase()}] ${message}`;

    // Console output
    console.log(logMessage);

    // File output
    fs.appendFileSync(this.logFile, `${logMessage}\n`);
  }

  info(message) {
    if (this.shouldLog('info')) this.log('info', message);
  }

  warn(message) {
    if (this.shouldLog('warn')) this.log('warn', message);
  }

  error(message) {
    if (this.shouldLog('error')) this.log('error', message);
  }

  debug(message) {
    if (this.shouldLog('debug')) this.log('debug', message);
  }

  shouldLog(logLevel) {
    const levels = { debug: 0, info: 1, warn: 2, error: 3 };
    const currentLevel = levels[config.logging.level] || 1;
    return levels[logLevel] >= currentLevel;
  }
}

module.exports = new Logger();
