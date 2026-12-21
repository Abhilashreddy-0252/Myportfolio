const mongoose = require('mongoose');

const educationSchema = new mongoose.Schema({
  degree: String,
  institution: String,
  website: String,
  cgpa: String,
  graduationYear: String,
  details: String
});

const internshipSchema = new mongoose.Schema({
  role: String,
  organization: String,
  website: String,
  duration: String,
  description: String,
  skillsLearned: [String]
});

const aboutSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      default: 'Abhilash Reddy Gurrala'
    },
    title: {
      type: String,
      default: 'Full Stack Developer & IT Student'
    },
    shortBio: {
      type: String,
      default: 'Final-year Information Technology student passionate about building efficient web applications and software engineering solutions.'
    },
    professionalSummary: {
      type: String,
      default: 'Final-year Information Technology student with hands-on experience in Python, Django, SQL, and full-stack web development. Passionate about software development and currently strengthening Data Structures and Algorithms. Eager to contribute to a dynamic software engineering team.'
    },
    careerObjective: {
      type: String,
      default: 'To secure a challenging role as a Full Stack Developer, Frontend Developer, or Software Developer, where I can leverage my skills in Data Structures & Algorithms (DSA) to build impactful applications.'
    },
    profileImage: {
      type: String,
      default: ''
    },
    education: [educationSchema],
    internships: [internshipSchema],
    interests: [String],
    personalInfo: {
      location: { type: String, default: 'Telangana, India' },
      degree: { type: String, default: 'B.Tech - Information Technology' },
      status: { type: String, default: 'Available for Hire / Internships' }
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('About', aboutSchema);
