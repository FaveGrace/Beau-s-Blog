const express = require('express');
const {registerUser, loginUser, getAllUsers, getProfile} = require('../controllers/authController');
const protect = require('../middlewares/authMiddleware');
const admin = require('../middlewares/roleMiddleware');
const router = express.Router();

router.post('/register-user', registerUser);
router.post('/login-user', loginUser);
router.get('/get-all-users', protect, admin, getAllUsers);
router.get('/my-profile', protect, getProfile);

module.exports = router;