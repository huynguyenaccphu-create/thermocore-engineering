const router = require('express').Router();
const uploadController = require('../../controllers/upload.controller');
const upload = require('../../middlewares/upload');
const { authenticateToken } = require('../../middlewares/auth');

router.post('/', authenticateToken, upload.single('image'), uploadController.uploadImage);

module.exports = router;
