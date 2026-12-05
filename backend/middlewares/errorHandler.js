const { isCelebrateError } = require('celebrate');
const { writeLog } = require('./logger');

module.exports = (error, req, res, next) => {
  if (res.headersSent) return next(error);
  let { statusCode = 500, message } = error;

  if (isCelebrateError(error)) {
    statusCode = 400;
    const [detail] = error.details.values();
    message = detail.message;
  } else if (error.code === 11000) {
    statusCode = 409;
    message = 'Ya existe una cuenta con ese correo';
  } else if (['ValidationError', 'CastError'].includes(error.name)) {
    statusCode = 400;
    message = 'Datos de la solicitud inválidos';
  } else if (error.type === 'entity.parse.failed') {
    statusCode = 400;
    message = 'El cuerpo debe contener JSON válido';
  }

  writeLog('error.log', {
    method: req.method, path: req.path, status: statusCode, error: error.name,
  });
  return res.status(statusCode).json({
    message: statusCode >= 500 ? 'Ha ocurrido un error en el servidor' : message,
  });
};
