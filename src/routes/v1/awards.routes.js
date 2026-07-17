const router = require('express').Router();
const awardsController = require('../../controllers/awards.controller');
const { requireAdmin } = require('../../middlewares/auth');

router.get('/', awardsController.list);
router.post('/', requireAdmin, awardsController.create);
router.put('/:id', requireAdmin, awardsController.update);
router.delete('/:id', requireAdmin, awardsController.remove);

module.exports = router;
