const Card = require('../models/card');
const { NOT_FOUND, httpError, readFields } = require('../utils/requestErrors');

const cardNotFound = () => httpError(NOT_FOUND, 'Tarjeta no encontrada');

module.exports.getCards = async (req, res) => {
  res.json(await Card.find({}));
};

module.exports.createCard = async (req, res) => {
  const fields = readFields(req.body, ['name', 'link']);
  const card = await Card.create({ ...fields, owner: req.user._id });
  res.status(201).json(card);
};

module.exports.deleteCard = async (req, res) => {
  const card = await Card.findOneAndDelete({
    _id: req.params.cardId,
    owner: req.user._id,
  });
  if (!card) {
    if (await Card.exists({ _id: req.params.cardId })) {
      throw httpError(403, 'Solo puedes eliminar tus propias tarjetas');
    }
    throw cardNotFound();
  }
  res.json(card);
};

module.exports.likeCard = async (req, res) => {
  const card = await Card.findByIdAndUpdate(
    req.params.cardId,
    { $addToSet: { likes: req.user._id } },
    { returnDocument: 'after' },
  ).orFail(cardNotFound);
  res.json(card);
};

module.exports.dislikeCard = async (req, res) => {
  const card = await Card.findByIdAndUpdate(
    req.params.cardId,
    { $pull: { likes: req.user._id } },
    { returnDocument: 'after' },
  ).orFail(cardNotFound);
  res.json(card);
};
