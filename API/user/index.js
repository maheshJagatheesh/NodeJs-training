const router = require('express').Router();
const controller = require('./controller');
const validate = require('../../middlewares/validate');
const { validateRegister, validateLogin } = require('./validator');

router.post('/register', validate(validateRegister), controller.register);
router.post('/login', validate(validateLogin), controller.login);

module.exports = router;