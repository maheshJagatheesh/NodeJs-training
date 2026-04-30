const router = require('express').Router();

router.use('/user', require('../API/user'));
router.use('/post', require('../API/post'));

module.exports = router;