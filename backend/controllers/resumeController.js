const Resume = require('../models/Resume');

// @desc    Get resume information
// @route   GET /api/resume
const getResume = async (req, res, next) => {
  try {
    let resume = await Resume.findOne();
    if (!resume) {
      resume = await Resume.create({});
    }
    res.json({ success: true, data: resume });
  } catch (error) {
    next(error);
  }
};

// @desc    Upload / Update resume PDF file
// @route   POST /api/resume/upload
const uploadResume = async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: 'Please upload a PDF file' });
    }

    const fileSizeMB = (req.file.size / (1024 * 1024)).toFixed(2);
    const sizeStr = fileSizeMB < 1 ? `${(req.file.size / 1024).toFixed(0)} KB` : `${fileSizeMB} MB`;

    const resumeData = {
      fileName: req.file.originalname,
      filePath: `/uploads/${req.file.filename}`,
      fileSize: sizeStr,
      lastUpdated: new Date()
    };

    let resume = await Resume.findOne();
    if (!resume) {
      resume = await Resume.create(resumeData);
    } else {
      resume = await Resume.findByIdAndUpdate(resume._id, resumeData, { new: true });
    }

    res.json({ success: true, message: 'Resume PDF uploaded successfully', data: resume });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getResume,
  uploadResume
};
