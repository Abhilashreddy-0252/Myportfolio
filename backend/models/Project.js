const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true
    },
    shortDescription: {
      type: String,
      required: true
    },
    overview: {
      type: String,
      default: ''
    },
    objectives: [String],
    technologies: [String],
    features: [String],
    challenges: {
      type: String,
      default: ''
    },
    outcomes: {
      type: String,
      default: ''
    },
    image: {
      type: String,
      default: ''
    },
    githubUrl: {
      type: String,
      default: ''
    },
    liveDemoUrl: {
      type: String,
      default: ''
    },
    category: {
      type: String,
      default: 'Machine Learning / Web Development'
    },
    featured: {
      type: Boolean,
      default: true
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Project', projectSchema);
