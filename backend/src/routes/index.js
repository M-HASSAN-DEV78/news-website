const express = require('express');

const authRoutes = require('./auth.routes');
const articleRoutes = require('./article.routes');
const categoryRoutes = require('./category.routes');
const userRoutes = require('./user.routes');
const searchRoutes = require('./search.routes');
const settingsRoutes = require('./settings.routes');
const uploadRoutes = require('./upload.routes');

const router = express.Router();

router.get('/health', (req, res) => res.status(200).json({ success: true, message: 'API is healthy' }));

router.use('/auth', authRoutes);
router.use('/articles', articleRoutes);
router.use('/categories', categoryRoutes);
router.use('/users', userRoutes);
router.use('/search', searchRoutes);
router.use('/settings', settingsRoutes);
router.use('/uploads', uploadRoutes);

module.exports = router;
