const mongoose = require('mongoose');

const skillSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },
    category: {
      type: String,
      required: true,
      enum: [
        'Programming Languages',
        'Frontend',
        'Backend & Frameworks',
        'Databases',
        'Tools & Version Control',
        'Core Subjects',
        'Soft Skills'
      ],
      default: 'Programming Languages'
    },
    proficiency: {
      type: Number,
      min: 0,
      max: 100,
      default: 80
    },
    icon: {
      type: String,
      default: 'code'
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Skill', skillSchema);
