const router = require('express').Router();
const categoriesController = require('../../controllers/categories.controller');

router.get('/', categoriesController.list);

module.exports = router;
