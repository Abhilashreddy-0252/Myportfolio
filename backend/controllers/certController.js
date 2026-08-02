const Certification = require('../models/Certification');

// @desc    Get all certifications
// @route   GET /api/certifications
const getCertifications = async (req, res, next) => {
  try {
    const certs = await Certification.find().sort({ createdAt: -1 });
    res.json({ success: true, count: certs.length, data: certs });
  } catch (error) {
    next(error);
  }
};

// @desc    Create new certification
// @route   POST /api/certifications
const createCertification = async (req, res, next) => {
  try {
    const certData = { ...req.body };
    if (req.file) {
      certData.certificateImage = `/uploads/${req.file.filename}`;
    }

    const cert = await Certification.create(certData);
    res.status(201).json({ success: true, message: 'Certification created successfully', data: cert });
  } catch (error) {
    next(error);
  }
};

// @desc    Update certification
// @route   PUT /api/certifications/:id
const updateCertification = async (req, res, next) => {
  try {
    const certData = { ...req.body };
    if (req.file) {
      certData.certificateImage = `/uploads/${req.file.filename}`;
    }

    const cert = await Certification.findByIdAndUpdate(req.params.id, certData, { new: true, runValidators: true });
    if (!cert) {
      return res.status(404).json({ success: false, message: 'Certification not found' });
    }
    res.json({ success: true, message: 'Certification updated successfully', data: cert });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete certification
// @route   DELETE /api/certifications/:id
const deleteCertification = async (req, res, next) => {
  try {
    const cert = await Certification.findByIdAndDelete(req.params.id);
    if (!cert) {
      return res.status(404).json({ success: false, message: 'Certification not found' });
    }
    res.json({ success: true, message: 'Certification deleted successfully' });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getCertifications,
  createCertification,
  updateCertification,
  deleteCertification
};
