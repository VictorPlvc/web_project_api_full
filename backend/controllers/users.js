const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { jwtSecret } = require('../config');
const User = require('../models/user');
const { NOT_FOUND, httpError, readFields } = require('../utils/requestErrors');

const userNotFound = () => httpError(NOT_FOUND, 'Usuario no encontrado');

module.exports.getUsers = async (req, res) => {
  res.json(await User.find({}));
};

module.exports.getUser = async (req, res) => {
  const user = await User.findById(req.params.userId).orFail(userNotFound);
  res.json(user);
};

module.exports.createUser = async (req, res) => {
  const {
    name, about, avatar, email, password,
  } = req.body;
  const hash = await bcrypt.hash(password, 10);
  const user = await User.create({
    name, about, avatar, email, password: hash,
  });
  res.status(201).json({
    _id: user._id, email: user.email, name: user.name, about: user.about, avatar: user.avatar,
  });
};

module.exports.login = async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email }).select('+password');
  if (!user || !await bcrypt.compare(password, user.password)) {
    throw httpError(401, 'Correo electrónico o contraseña incorrectos');
  }
  const token = jwt.sign({ _id: user._id }, jwtSecret, { expiresIn: '7d', algorithm: 'HS256' });
  res.json({ token });
};

module.exports.getCurrentUser = async (req, res) => {
  res.json(await User.findById(req.user._id).orFail(userNotFound));
};

async function updateUser(req, fields) {
  const changes = readFields(req.body, fields);
  return User.findByIdAndUpdate(req.user._id, changes, { returnDocument: 'after', runValidators: true })
    .orFail(userNotFound);
}

module.exports.updateProfile = async (req, res) => {
  res.json(await updateUser(req, ['name', 'about']));
};

module.exports.updateAvatar = async (req, res) => {
  res.json(await updateUser(req, ['avatar']));
};
