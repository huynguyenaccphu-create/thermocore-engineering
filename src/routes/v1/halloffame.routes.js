const router = require('express').Router();
const halloffameController = require('../../controllers/halloffame.controller');
const { requireAdmin } = require('../../middlewares/auth');

router.get('/', halloffameController.list);
router.post('/', requireAdmin, halloffameController.create);
router.put('/:id', requireAdmin, halloffameController.update);
router.delete('/:id', requireAdmin, halloffameController.remove);

module.exports = router;
