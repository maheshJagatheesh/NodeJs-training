const router = require('express').Router();
const controller = require('./controller');
const auth = require('../../middlewares/auth');

router.post('/', auth, controller.create);
router.get('/', controller.getAll);

module.exports = router;