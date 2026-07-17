const router = require('express').Router();
const activitiesController = require('../../controllers/activities.controller');
const { requireAdmin } = require('../../middlewares/auth');

router.get('/', activitiesController.list);
router.post('/', requireAdmin, activitiesController.create);
router.put('/:id', requireAdmin, activitiesController.update);
router.delete('/:id', requireAdmin, activitiesController.remove);

module.exports = router;
