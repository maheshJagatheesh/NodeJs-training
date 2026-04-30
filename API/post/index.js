const router = require('express').Router();
const controller = require('./controller');
const auth = require('../../middlewares/auth');
const validate = require('../../middlewares/validate');
const { validateCreatePost, validateUpdatePost } = require('./validator');

router.post('/', auth, validate(validateCreatePost), controller.create);
router.get('/', controller.getAll);
router.put('/:id', auth, validate(validateUpdatePost), controller.update);
router.delete('/:id', auth, controller.remove);

module.exports = router;