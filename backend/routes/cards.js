const router = require('express').Router();
const {
  getCards, createCard, deleteCard, likeCard, dislikeCard,
} = require('../controllers/cards');

const validate = require('../middlewares/validate');

router.get('/', getCards);
router.post('/', validate.card, createCard);
router.delete('/:cardId', validate.cardId, deleteCard);
router.put('/:cardId/likes', validate.cardId, likeCard);
router.delete('/:cardId/likes', validate.cardId, dislikeCard);

module.exports = router;
