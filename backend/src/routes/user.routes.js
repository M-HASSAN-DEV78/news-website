const express = require('express');
const userController = require('../controllers/user.controller');
const { protect } = require('../middleware/auth.middleware');
const { authorize } = require('../middleware/role.middleware');
const validate = require('../middleware/validate.middleware');
const { createUserRules, updateUserRules } = require('../validators/user.validator');
const { mongoIdParamRules } = require('../validators/article.validator');

const router = express.Router();

// All user-management routes are restricted to superAdmin.
router.use(protect, authorize('superAdmin'));

router.get('/', userController.getUsers);
router.get('/:id', mongoIdParamRules('id'), validate, userController.getUserById);
router.post('/', createUserRules, validate, userController.createUser);
router.patch('/:id', updateUserRules, validate, userController.updateUser);
router.post('/:id/reset-password', mongoIdParamRules('id'), validate, userController.resetPassword);
router.patch('/:id/deactivate', mongoIdParamRules('id'), validate, userController.deactivateUser);
router.patch('/:id/activate', mongoIdParamRules('id'), validate, userController.activateUser);
router.delete('/:id', mongoIdParamRules('id'), validate, userController.deleteUser);

module.exports = router;
