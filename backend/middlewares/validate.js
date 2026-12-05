const { celebrate, Joi, Segments } = require('celebrate');
const validator = require('validator');

const url = Joi.string().trim().custom((value, helpers) => (
  validator.isURL(value, { protocols: ['http', 'https'], require_protocol: true })
    ? value : helpers.error('string.uri')
));
const email = Joi.string().trim().lowercase().email({ tlds: { allow: false } })
  .required();
const password = Joi.string().required().custom((value, helpers) => (
  Buffer.byteLength(value) <= 72 ? value : helpers.error('string.max', { limit: 72 })
));
const handle = Joi.string().trim().min(2).max(30);
const body = (fields) => celebrate({ [Segments.BODY]: Joi.object(fields).required() });
const id = (key) => celebrate({
  [Segments.PARAMS]: Joi.object({ [key]: Joi.string().hex().length(24).required() }),
});

module.exports = {
  signup: body({
    email, password, name: handle.empty(''), about: handle.empty(''), avatar: url.empty(''),
  }),
  signin: body({ email, password }),
  profile: body({ name: handle.required(), about: handle.required() }),
  avatar: body({ avatar: url.required() }),
  card: body({ name: handle.required(), link: url.required() }),
  userId: id('userId'),
  cardId: id('cardId'),
};
