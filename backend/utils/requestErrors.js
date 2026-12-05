const BAD_REQUEST = 400;
const NOT_FOUND = 404;
const INTERNAL_ERROR = 500;

function httpError(statusCode, message) {
  return Object.assign(new Error(message), { statusCode });
}

function readFields(body, fields) {
  return Object.fromEntries(fields.map((field) => {
    const value = body && body[field];
    if (typeof value !== 'string') throw httpError(BAD_REQUEST, `El campo ${field} debe ser texto`);
    return [field, value];
  }));
}

module.exports = {
  BAD_REQUEST, NOT_FOUND, INTERNAL_ERROR, httpError, readFields,
};
