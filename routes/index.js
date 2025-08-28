const express = require('express');
const router = express.Router();

router.use('/auth', require('./authRoutes'));
router.use('/blogs', require('./blogRoutes'));
router.use('/comments', require('./commentRoutes'));
router.use('/admin', require('./adminRoutes'));

module.exports = router;