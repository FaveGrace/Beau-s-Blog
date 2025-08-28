const express = require('express');
const {dashboardData, makeAdmin} = require('../controllers/adminController');
const protect = require('../middlewares/authMiddleware');
const admin = require('../middlewares/roleMiddleware');
const router = express.Router();

router.get('/dashboard', protect, admin, dashboardData);
router.put('/make-admin/:userId', protect, admin, makeAdmin);

module.exports = router;