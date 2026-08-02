const express = require('express');
const router = express.Router();
const { loginAdmin, verifyAdmin, changePassword } = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');

router.post('/login', loginAdmin);
router.get('/verify', protect, verifyAdmin);
router.put('/change-password', protect, changePassword);

module.exports = router;
