const router = require('express').Router();
const {
  getUsers, getUser, getCurrentUser, updateProfile, updateAvatar,
} = require('../controllers/users');

const validate = require('../middlewares/validate');

router.get('/', getUsers);
router.get('/me', getCurrentUser);
router.patch('/me', validate.profile, updateProfile);
router.patch('/me/avatar', validate.avatar, updateAvatar);
router.get('/:userId', validate.userId, getUser);

module.exports = router;
