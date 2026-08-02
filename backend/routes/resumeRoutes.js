const express = require('express');
const router = express.Router();
const { getResume, uploadResume } = require('../controllers/resumeController');
const { protect } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

router.get('/', getResume);
router.post('/upload', protect, upload.single('resume'), uploadResume);

module.exports = router;
