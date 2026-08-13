const express = require('express');
const settingsController = require('../controllers/settings.controller');
const { protect } = require('../middleware/auth.middleware');
const { authorize } = require('../middleware/role.middleware');

const router = express.Router();

router.get('/', settingsController.getSettings);
router.patch('/', protect, authorize('superAdmin'), settingsController.updateSettings);

module.exports = router;
