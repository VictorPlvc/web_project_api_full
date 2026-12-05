const mongoose = require('mongoose');
const validator = require('validator');
const validateUrl = require('../utils/validateUrl');

const userSchema = new mongoose.Schema({
  name: {
    type: String, minlength: 2, maxlength: 30, default: 'Jacques Cousteau',
  },
  about: {
    type: String, minlength: 2, maxlength: 30, default: 'Explorador',
  },
  avatar: {
    type: String,
    default: 'https://practicum-content.s3.us-west-1.amazonaws.com/resources/moved_avatar_1604080799.jpg',
    validate: { validator: validateUrl, message: 'El enlace del avatar no es válido' },
  },
  email: {
    type: String,
    required: true,
    unique: true,
    sparse: true,
    lowercase: true,
    validate: validator.isEmail,
  },
  password: { type: String, required: true, select: false },
});

module.exports = mongoose.model('user', userSchema);
