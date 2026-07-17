const router = require('express').Router();

router.use('/', require('./auth.routes')); // POST /login
router.use('/upload', require('./upload.routes'));
router.use('/categories', require('./categories.routes'));
router.use('/activities', require('./activities.routes'));
router.use('/awards', require('./awards.routes'));
router.use('/news', require('./news.routes'));
router.use('/halloffame', require('./halloffame.routes'));

module.exports = router;
