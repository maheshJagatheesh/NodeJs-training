const router = require('express').Router();
const controller = require('./controller');
const auth = require('../../middlewares/auth');

router.post('/', auth, controller.create);
router.get('/', controller.getAll);
router.put('/:id', auth, controller.update);
router.delete('/:id', auth, controller.remove);

module.exports = router;