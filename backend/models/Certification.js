const mongoose = require('mongoose');

const certificationSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },
    organization: {
      type: String,
      required: true
    },
    year: {
      type: String,
      default: '2024'
    },
    credentialId: {
      type: String,
      default: ''
    },
    certificateImage: {
      type: String,
      default: ''
    },
    description: {
      type: String,
      default: ''
    },
    verificationUrl: {
      type: String,
      default: ''
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Certification', certificationSchema);
