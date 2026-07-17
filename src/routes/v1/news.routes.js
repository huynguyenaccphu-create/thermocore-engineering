const router = require('express').Router();
const newsController = require('../../controllers/news.controller');
const { requireAdmin } = require('../../middlewares/auth');

router.get('/', newsController.list);
router.post('/', requireAdmin, newsController.create);
router.put('/:id', requireAdmin, newsController.update);
router.delete('/:id', requireAdmin, newsController.remove);

module.exports = router;
