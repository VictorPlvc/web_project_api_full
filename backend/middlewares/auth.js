const jwt = require('jsonwebtoken');
const { isObjectIdOrHexString } = require('mongoose');
const { jwtSecret } = require('../config');
const { httpError } = require('../utils/requestErrors');

module.exports = (req, res, next) => {
  const match = /^Bearer (\S+)$/i.exec(req.get('Authorization') || '');
  if (!match) return next(httpError(401, 'Se requiere un token de autorización'));
  try {
    const payload = jwt.verify(match[1], jwtSecret, { algorithms: ['HS256'] });
    if (!isObjectIdOrHexString(payload._id)) return next(httpError(401, 'Token inválido'));
    req.user = payload;
    return next();
  } catch (error) {
    return next(httpError(401, 'Token inválido o vencido'));
  }
};
