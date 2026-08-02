const express = require('express');
const router = express.Router();
const {
  getCertifications,
  createCertification,
  updateCertification,
  deleteCertification
} = require('../controllers/certController');
const { protect } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

router.get('/', getCertifications);
router.post('/', protect, upload.single('certificateImage'), createCertification);
router.put('/:id', protect, upload.single('certificateImage'), updateCertification);
router.delete('/:id', protect, deleteCertification);

module.exports = router;
