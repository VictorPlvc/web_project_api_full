const fs = require('node:fs');
const path = require('node:path');

const logDir = process.env.LOG_DIR || path.resolve(__dirname, '..');

function writeLog(file, fields) {
  fs.appendFile(path.join(logDir, file), `${JSON.stringify({
    timestamp: new Date().toISOString(), ...fields,
  })}\n`, (error) => {
    if (error) console.error(error.message);
  });
}

function requestLogger(req, res, next) {
  res.once('finish', () => writeLog('request.log', {
    method: req.method, path: req.path, status: res.statusCode,
  }));
  next();
}

module.exports = { requestLogger, writeLog };
