const mongoose = require('mongoose');

const resumeSchema = new mongoose.Schema(
  {
    fileName: {
      type: String,
      default: 'Abhilash_Reddy_Resume.pdf'
    },
    filePath: {
      type: String,
      default: '/uploads/resume.pdf'
    },
    fileSize: {
      type: String,
      default: '250 KB'
    },
    lastUpdated: {
      type: Date,
      default: Date.now
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Resume', resumeSchema);
