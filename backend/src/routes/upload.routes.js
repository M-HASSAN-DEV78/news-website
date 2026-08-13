const express = require('express');
const uploadController = require('../controllers/upload.controller');
const { protect } = require('../middleware/auth.middleware');
const { authorize } = require('../middleware/role.middleware');
const { upload } = require('../services/upload.service');

const router = express.Router();

const ALL_STAFF = ['superAdmin', 'editor', 'author'];

router.get('/', protect, authorize(...ALL_STAFF), uploadController.listImages);
router.post('/', protect, authorize(...ALL_STAFF), upload.single('image'), uploadController.uploadImage);
router.delete('/:filename', protect, authorize(...ALL_STAFF), uploadController.deleteImage);

module.exports = router;
