const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const Admin = require('./models/Admin');
const About = require('./models/About');
const Skill = require('./models/Skill');
const Project = require('./models/Project');
const Certification = require('./models/Certification');
const ContactInfo = require('./models/ContactInfo');
const Resume = require('./models/Resume');

const seedDatabase = async () => {
  try {
    const mongoUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/portfolio_db';
    await mongoose.connect(mongoUri);
    console.log('[Seed] Connected to MongoDB for seeding...');

    // 1. Seed Admin User
    const adminEmail = process.env.ADMIN_EMAIL || 'admin@portfolio.com';
    const adminPassword = process.env.ADMIN_PASSWORD || 'Admin@12345';
    
    let admin = await Admin.findOne({ email: adminEmail.toLowerCase() });
    if (!admin) {
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(adminPassword, salt);
      admin = await Admin.create({
        email: adminEmail.toLowerCase(),
        password: hashedPassword,
        name: 'Abhilash Reddy Gurrala'
      });
      console.log(`[Seed] Admin user created with email: ${adminEmail}`);
    }

    // 2. Seed About Info
    const aboutCount = await About.countDocuments();
    if (aboutCount === 0) {
      await About.create({
        fullName: 'ABHILASH REDDY GURRALA',
        title: 'Full Stack Developer & IT Student',
        profileImage: '/uploads/profile.jpg',
        shortBio: 'Final-year Information Technology student passionate about software engineering, web development, and problem solving.',
        professionalSummary: 'Final-year Information Technology student with hands-on experience in Python, Django, SQL, and full-stack web development. Passionate about software development and currently strengthening Data Structures and Algorithms. Eager to contribute to a dynamic software engineering team.',
        careerObjective: 'To secure a challenging entry-level software development role in a dynamic organization where I can leverage my Full-Stack Web Development, Data Structures, and Python/Java skills to build impactful applications.',
        education: [
          {
            degree: 'B.Tech - Information Technology',
            institution: 'Teegala Krishna Reddy Engineering College',
            website: 'https://tkrec.ac.in/',
            cgpa: 'CGPA: 8.40 / 10',
            graduationYear: 'Expected Graduation: 2027',
            details: 'Comprehensive coursework in Data Structures & Algorithms, Object-Oriented Programming, Database Management Systems, and Web Technologies.'
          }
        ],
        internship: {
          role: 'Full Stack Web Development with AI Tools Intern',
          organization: 'Edunet Foundation & TASKAI',
          website: 'https://edunetfoundation.org/',
          duration: '6-Week Internship Training',
          description: 'Completed an intensive 6-week Full Stack Web Development with AI Tools training program covering Python, Django, HTML5, CSS3, SQL, Git, and AI-assisted software development.',
          skillsLearned: ['Python', 'Django', 'HTML5', 'CSS3', 'SQL', 'Git', 'AI Development']
        },
        interests: [
          'Full Stack Web Development',
          'Cybersecurity & Machine Learning',
          'Data Structures & Algorithms',
          'Cloud Technologies'
        ],
        personalInfo: {
          location: 'Telangana, India',
          degree: 'B.Tech in Information Technology',
          status: 'Available for Software Engineering Roles & Internships'
        }
      });
      console.log('[Seed] About section populated from resume.');
    }

    // 3. Seed Skills
    const skillCount = await Skill.countDocuments();
    if (skillCount === 0) {
      const skillsData = [
        // Programming Languages
        { name: 'Python', category: 'Programming Languages', proficiency: 90, icon: 'code' },
        { name: 'C Programming', category: 'Programming Languages', proficiency: 75, icon: 'code' },

        // Frontend
        { name: 'HTML5', category: 'Frontend', proficiency: 95, icon: 'layout' },
        { name: 'CSS3', category: 'Frontend', proficiency: 90, icon: 'layers' },
        { name: 'JavaScript', category: 'Frontend', proficiency: 85, icon: 'code-2' },
        { name: 'React.js', category: 'Frontend', proficiency: 80, icon: 'atom' },

        // Backend & Frameworks
        { name: 'Django', category: 'Backend & Frameworks', proficiency: 85, icon: 'server' },
        { name: 'Node.js', category: 'Backend & Frameworks', proficiency: 80, icon: 'cpu' },
        { name: 'Express.js', category: 'Backend & Frameworks', proficiency: 80, icon: 'server' },

        // Databases
        { name: 'SQL', category: 'Databases', proficiency: 85, icon: 'database' },
        { name: 'MongoDB', category: 'Databases', proficiency: 80, icon: 'database' },

        // Tools & Version Control
        { name: 'GitHub / Git', category: 'Tools & Version Control', proficiency: 90, icon: 'git-branch' },
        { name: 'MS Word', category: 'Tools & Version Control', proficiency: 85, icon: 'file-text' },
        { name: 'Microsoft PowerPoint', category: 'Tools & Version Control', proficiency: 85, icon: 'monitor' },
        { name: 'Excel', category: 'Tools & Version Control', proficiency: 80, icon: 'grid' },

        // Core Subjects
        { name: 'Data Structures & Algorithms (DSA)', category: 'Core Subjects', proficiency: 80, icon: 'brain' },
        { name: 'Object Oriented Programming (OOP)', category: 'Core Subjects', proficiency: 85, icon: 'box' },

        // Soft Skills
        { name: 'Problem Solving', category: 'Soft Skills', proficiency: 90, icon: 'lightbulb' },
        { name: 'Communication', category: 'Soft Skills', proficiency: 85, icon: 'message-square' },
        { name: 'Team Collaboration', category: 'Soft Skills', proficiency: 90, icon: 'users' },
        { name: 'Time Management', category: 'Soft Skills', proficiency: 85, icon: 'clock' },
        { name: 'Continuous Learning', category: 'Soft Skills', proficiency: 95, icon: 'trending-up' }
      ];

      await Skill.insertMany(skillsData);
      console.log('[Seed] Technical and Soft Skills populated.');
    }

    // 4. Seed Projects
    const projectCount = await Project.countDocuments();
    if (projectCount === 0) {
      const projectsData = [
        {
          title: 'Live Login Anomaly Detector',
          shortDescription: 'Real-time cybersecurity system developed using Python & Machine Learning to detect suspicious login activities based on user activity patterns.',
          overview: 'The Live Login Anomaly Detector is an intelligent cybersecurity application designed to monitor user authentication events in real time. It uses machine learning algorithms to identify anomalous login behaviors, protecting user accounts from credential stuffing, brute force attacks, and unauthorized access.',
          objectives: [
            'Detect unusual login behavior using machine learning pattern analysis.',
            'Track user IP addresses and login timestamp frequencies in real time.',
            'Alert system administrators upon detecting multiple failed login attempts.',
            'Enhance online security infrastructure with automated threat classification.'
          ],
          technologies: ['Python', 'Machine Learning', 'IP Tracking', 'Flask / Django', 'Data Analysis'],
          features: [
            'Real-Time Anomaly Detection',
            'IP Address Tracking & Geo-Analysis',
            'Login Time Pattern Monitoring',
            'Failed Login Attempt Alerts',
            'Interactive Security Dashboard'
          ],
          challenges: 'Balancing detection accuracy to minimize false positives while identifying genuine threat patterns across varying user login habits.',
          outcomes: 'Successfully detected over 95% of simulated suspicious login attempts and significantly improved cybersecurity problem-solving expertise.',
          githubUrl: 'https://github.com/Abhilashreddy-0252',
          liveDemoUrl: '#',
          category: 'Cybersecurity & Machine Learning',
          featured: true
        },
        {
          title: 'Face Recognition System',
          shortDescription: 'Computer Vision & AI/ML powered Face Detection and Verification application utilizing Python and OpenCV for secure user identification.',
          overview: 'A robust Face Recognition System built with Python, OpenCV, and Deep Learning techniques. The system performs accurate real-time facial feature extraction, image preprocessing, and user verification suitable for automated attendance systems and biometric access control.',
          objectives: [
            'Build a high-precision real-time face detection pipeline using OpenCV.',
            'Extract facial landmark features for multi-user classification.',
            'Train machine learning models for fast verification with minimal latency.',
            'Provide an intuitive interface for live video feed monitoring.'
          ],
          technologies: ['Python', 'OpenCV', 'AI/ML', 'Machine Learning', 'Computer Vision', 'NumPy'],
          features: [
            'Real-Time Face Detection & Tracking',
            'Facial Feature Extraction Pipeline',
            'Multi-User Verification & Database Matching',
            'Automated Attendance Logging Capability',
            'High Accuracy Under Varying Lighting'
          ],
          challenges: 'Handling variations in facial lighting, angles, and facial expressions during real-time video stream processing.',
          outcomes: 'Achieved high recognition accuracy across diverse user testing profiles and deployed a functional biometric identification system.',
          githubUrl: 'https://github.com/Abhilashreddy-0252',
          liveDemoUrl: '#',
          category: 'Artificial Intelligence & Computer Vision',
          featured: true
        }
      ];

      await Project.insertMany(projectsData);
      console.log('[Seed] Projects populated from resume.');
    }

    // 5. Seed Certifications
    const certCount = await Certification.countDocuments();
    if (certCount === 0) {
      const certsData = [
        {
          name: 'Full Stack Web Development with AI Tools',
          organization: 'Edunet Foundation & TASKAI',
          year: '2024',
          credentialId: 'EDUNET-FS-2024',
          verificationUrl: 'https://edunetfoundation.org/'
        },
        {
          name: 'Skills Passport',
          organization: 'EY & Microsoft',
          year: '2024',
          credentialId: 'EY-MSFT-SP-2024',
          verificationUrl: 'https://www.ey.com/'
        },
        {
          name: 'Oracle Cloud Infrastructure – AI Foundations Associate',
          organization: 'Oracle',
          year: '2025',
          credentialId: 'OCI-AI-2025',
          verificationUrl: 'https://www.oracle.com/'
        },
        {
          name: 'Micro-Certification – Welcome to ServiceNow',
          organization: 'ServiceNow',
          year: '2024',
          credentialId: 'SNOW-MICRO-2024',
          verificationUrl: 'https://www.servicenow.com/'
        },
        {
          name: 'ServiceNow Certified Implementation Specialist – Data Foundations (CMDB & CSDM)',
          organization: 'ServiceNow',
          year: 'June 2026',
          credentialId: 'SNOW-CIS-DF-2026',
          verificationUrl: 'https://www.servicenow.com/'
        }
      ];

      await Certification.insertMany(certsData);
      console.log('[Seed] Certifications populated from resume.');
    }

    // 6. Seed Contact Info
    const contactCount = await ContactInfo.countDocuments();
    if (contactCount === 0) {
      await ContactInfo.create({
        phone: '+91 9951815137',
        email: 'abhilashreddyit09@gmail.com',
        location: 'Telangana, India',
        linkedin: 'https://www.linkedin.com/in/abhilash-reddy-gurrala',
        github: 'https://github.com/Abhilashreddy-0252'
      });
      console.log('[Seed] Contact Information populated from resume.');
    }

    // 7. Seed Resume
    const resumeCount = await Resume.countDocuments();
    if (resumeCount === 0) {
      await Resume.create({
        fileName: 'ABHILASH_REDDY_GURRALA_RESUME.pdf',
        filePath: '/uploads/resume.pdf',
        fileSize: '240 KB',
        lastUpdated: new Date()
      });
      console.log('[Seed] Resume details created.');
    }

    console.log('[Seed] All database seeding completed successfully!');
  } catch (error) {
    console.error('[Seed Error]:', error.message);
  }
};

if (require.main === module) {
  seedDatabase().then(() => mongoose.connection.close());
}

module.exports = seedDatabase;
