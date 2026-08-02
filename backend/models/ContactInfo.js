const mongoose = require('mongoose');

const contactInfoSchema = new mongoose.Schema(
  {
    phone: {
      type: String,
      default: '+91 9951815137'
    },
    email: {
      type: String,
      default: 'abhilashreddyit09@gmail.com'
    },
    location: {
      type: String,
      default: 'Telangana, India'
    },
    linkedin: {
      type: String,
      default: 'https://www.linkedin.com/in/abhilash-reddy-gurrala'
    },
    github: {
      type: String,
      default: 'https://github.com/Abhilashreddy-0252'
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('ContactInfo', contactInfoSchema);
