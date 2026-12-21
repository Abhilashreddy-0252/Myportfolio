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
        careerObjective: 'To secure a challenging role as a Full Stack Developer, Frontend Developer, or Software Developer, where I can leverage my skills in Data Structures & Algorithms (DSA) to build impactful applications.',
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
        internships: [
          {
            role: 'Web Development Intern',
            organization: 'DRDO — Research Centre Imarat (RCI)',
            website: 'https://www.drdo.gov.in/',
            duration: 'Internship',
            description: 'Worked on web development using Python, Flask, SQL, and modern frontend technologies to build secure, responsive, and data-driven web applications. Contributed to backend REST APIs, database schema design, and UI development.',
            skillsLearned: ['Python', 'Flask', 'SQL', 'HTML5', 'CSS3', 'JavaScript', 'REST APIs', 'Database Design', 'Git', 'Web Security']
          },
          {
            role: 'Full Stack Web Development with AI Tools Intern',
            organization: 'Edunet Foundation & TASKAI',
            website: 'https://edunetfoundation.org/',
            duration: '6-Week Internship Training',
            description: 'Completed an intensive 6-week Full Stack Web Development with AI Tools training program covering Python, Django, HTML5, CSS3, SQL, Git, and AI-assisted software development.',
            skillsLearned: ['Python', 'Django', 'HTML5', 'CSS3', 'SQL', 'Git', 'AI Development']
          },
          {
            role: 'Web Development Intern',
            organization: 'Apex Technologies',
            website: '',
            duration: '3 Months',
            description: 'Learned MERN stack and web application building. Gained hands-on experience in developing dynamic web applications.',
            skillsLearned: ['HTML5', 'CSS3', 'JavaScript', 'MERN Stack', 'Git', 'GitHub']
          }
        ],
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
        { name: 'Flask', category: 'Backend & Frameworks', proficiency: 85, icon: 'server' },
        { name: 'REST APIs', category: 'Backend & Frameworks', proficiency: 85, icon: 'server' },
        { name: 'Node.js', category: 'Backend & Frameworks', proficiency: 80, icon: 'cpu' },
        { name: 'Express.js', category: 'Backend & Frameworks', proficiency: 80, icon: 'server' },

        // Databases
        { name: 'SQL', category: 'Databases', proficiency: 85, icon: 'database' },
        { name: 'Database Design', category: 'Databases', proficiency: 80, icon: 'database' },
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
          image: '/assets/projects/anomaly.svg',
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
          image: '/assets/projects/facerecog.svg',
          githubUrl: 'https://github.com/Abhilashreddy-0252',
          liveDemoUrl: '#',
          category: 'Artificial Intelligence & Computer Vision',
          featured: true
        },
        {
          title: 'Smart Grocery Mart',
          shortDescription: 'Full-stack e-commerce web application designed to provide a convenient online grocery shopping experience with a responsive interface.',
          overview: 'Smart Grocery Mart is a full-stack e-commerce web application designed to provide a convenient online grocery shopping experience. Users can browse grocery products, search and filter items, manage their shopping cart, and place orders through an easy-to-use interface. The project focuses on building a complete end-to-end shopping platform with a responsive frontend and backend services.',
          objectives: [
            'Build a complete full-stack grocery shopping platform.',
            'Provide users with an easy and responsive shopping experience.',
            'Implement product browsing, searching, filtering, cart, and order management.',
            'Develop secure communication between frontend and backend.',
            'Gain practical experience in full-stack web development and database integration.'
          ],
          technologies: ['HTML', 'CSS', 'JavaScript', 'React.js', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs', 'Git', 'GitHub'],
          features: [
            'Browse and explore grocery products',
            'Search and filter products',
            'Add, update, and remove products from cart',
            'Order management',
            'User authentication and account management',
            'Product pricing and quantity management',
            'Responsive design for different screen sizes',
            'Frontend-backend API integration',
            'Database-driven product and order management'
          ],
          challenges: 'Connecting the frontend with backend REST APIs. Managing product, cart, and order data efficiently. Implementing authentication and user-specific data. Designing a responsive interface for different devices. Handling database operations and API errors.',
          outcomes: 'Successfully developed a functional full-stack grocery shopping application. Gained hands-on experience with frontend, backend, APIs, and database integration. Improved understanding of CRUD operations and real-world e-commerce workflows.',
          image: '/assets/projects/grocerymart.svg',
          githubUrl: '',
          liveDemoUrl: '',
          category: 'Full Stack Web Development',
          featured: true
        },
        {
          title: 'Hire Hub — Two-Role Recruitment & Job Portal',
          shortDescription: 'Full-stack recruitment platform with role-based experiences for applicants and recruiters.',
          overview: 'Hire Hub is a full-stack recruitment platform designed to connect job seekers and recruiters through a single web application. The system provides separate role-based experiences for Applicants and Recruiters, allowing applicants to search and apply for jobs while recruiters can create, manage, and monitor job applications.',
          objectives: [
            'Build a centralized platform for job seekers and recruiters.',
            'Implement separate functionalities for Applicants and Recruiters.',
            'Simplify the job searching and application process.',
            'Allow recruiters to efficiently manage job postings and applications.',
            'Implement role-based authentication and access control.',
            'Provide a responsive and user-friendly interface.'
          ],
          technologies: ['HTML', 'CSS', 'JavaScript', 'React.js', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs', 'Role-Based Authentication', 'Git', 'GitHub'],
          features: [
            'Applicant: User registration, login, profile management, and application tracking',
            'Applicant: Browse, search, filter, view, and apply for jobs',
            'Recruiter: Registration, login, and profile management',
            'Recruiter: Create, publish, edit, and manage job postings',
            'Recruiter: View applicants and manage application status',
            'Two-role authentication system and access control',
            'Database-driven job and application management',
            'Responsive user interface'
          ],
          challenges: 'Implementing authentication for two different user roles. Managing different permissions for Applicants and Recruiters. Designing the job application workflow. Connecting frontend components with backend REST APIs. Managing relationships between users, jobs, and applications. Handling database operations and application states.',
          outcomes: 'Developed a functional two-role recruitment platform. Gained practical experience with role-based authentication and authorization. Improved understanding of REST API development and database integration. Implemented real-world recruitment workflows for both applicants and recruiters. Strengthened full-stack development, debugging, and problem-solving skills.',
          image: '/assets/projects/hirehub.svg',
          githubUrl: '',
          liveDemoUrl: '',
          category: 'Full Stack Web Development',
          featured: true
        },
        {
          title: 'Personal Portfolio & Admin CMS',
          shortDescription: 'Responsive full-stack developer portfolio featuring dark/light theming, certificate verification & downloads, dedicated internships section, and a JWT-protected Admin CMS.',
          overview: 'A production-ready MERN portfolio platform built with React, Vite, Express.js, and MongoDB. Includes a dynamic public showcase with ScrollSpy navigation, category-based project filtering, certificate modals with QR verification and downloads, plus a secure admin dashboard to manage content and messages.',
          objectives: [
            'Showcase projects, internships, certifications, skills, and resume in one responsive web app',
            'Support seamless dark and light theming with localStorage persistence',
            'Provide fallback static data synchronization alongside a MongoDB REST API backend'
          ],
          technologies: ['React.js', 'Vite', 'Node.js', 'Express.js', 'MongoDB', 'JWT Auth', 'CSS3'],
          features: [
            'Dark/light mode toggle with persistence',
            'Fullscreen profile viewer',
            'Certificate preview, verification & download',
            'JWT-protected admin dashboard & resume viewer'
          ],
          image: '/assets/projects/portfolio.svg',
          githubUrl: 'https://github.com/Abhilashreddy-0252',
          liveDemoUrl: '',
          category: 'Full Stack Web Development',
          featured: true
        },
        {
          title: 'AI FAQ Chatbot',
          shortDescription: 'Intelligent FAQ assistant built with Python, Flask, and NLP techniques to answer user questions quickly through a clean conversational web interface.',
          overview: 'An AI-powered FAQ Chatbot designed to understand natural language user queries and return accurate, context-relevant answers from a curated knowledge base. Built with a Python & Flask backend API and a responsive web chat interface.',
          objectives: [
            'Match natural language questions to relevant FAQ answers using NLP similarity techniques',
            'Provide instant, user-friendly chat interactions with fallback handling',
            'Enable easy expansion of FAQ datasets through structured backend storage'
          ],
          technologies: ['Python', 'Flask', 'NLP', 'JavaScript', 'HTML5', 'CSS3', 'REST APIs'],
          features: [
            'Instant conversational Q&A interface',
            'Natural language query matching',
            'Suggested quick-question chips',
            'Graceful fallback for unrecognized queries'
          ],
          image: '/assets/projects/aifaqchatbot.svg',
          githubUrl: '',
          liveDemoUrl: '',
          category: 'Machine Learning / Web Development',
          featured: true
        },
        {
          title: 'Python Language Translator',
          shortDescription: 'Web-based multi-language translator powered by Python and Flask supporting instant text translation, language swapping, and clean copy-to-clipboard controls.',
          overview: 'A fast and intuitive language translation tool developed with Python and Flask. Allows users to enter or paste text, pick source and target languages, translate instantly, swap languages in one click, and copy translated output seamlessly.',
          objectives: [
            'Translate text accurately across multiple global and regional languages',
            'Deliver a responsive, low-friction web interface with instant language swapping',
            'Integrate clean Python backend REST endpoints with robust error handling'
          ],
          technologies: ['Python', 'Flask', 'REST APIs', 'HTML5', 'CSS3', 'JavaScript'],
          features: [
            'Multi-language text translation',
            'One-click source/target language swap',
            'Copy translated text to clipboard',
            'Auto-detect language & clear input controls'
          ],
          image: '/assets/projects/translator.svg',
          githubUrl: '',
          liveDemoUrl: '',
          category: 'Web Development',
          featured: true
        },
        {
          title: 'Travel Sphere',
          shortDescription: 'Full-stack travel discovery and trip planning web platform for exploring destinations, filtering experiences, and organizing personalized itineraries.',
          overview: 'Travel Sphere is a responsive web application built for travelers to discover destinations, browse curated guides, filter trips by category or budget, and plan personalized travel itineraries in one unified platform.',
          objectives: [
            'Provide an engaging, mobile-friendly destination discovery experience',
            'Allow users to filter destinations and build custom trip plans',
            'Design scalable REST APIs and database schemas for destinations and itineraries'
          ],
          technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs', 'CSS3', 'JavaScript'],
          features: [
            'Destination browsing & search filters',
            'Detailed destination cards & guides',
            'Saved wishlist & trip itinerary planning',
            'Responsive modern travel UI'
          ],
          image: '/assets/projects/travelsphere.svg',
          githubUrl: '',
          liveDemoUrl: '',
          category: 'Full Stack Web Development',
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
          name: 'Web Development Internship — Certificate of Internship Completion',
          organization: 'Apex Skill Technologies',
          year: '2026',
          credentialId: 'CERT-IN-611F-FF58',
          certificateImage: '/assets/certs/cert_apex_internship_completion.png',
          verificationUrl: 'https://app.apexskilltech.com/verify/CERT-IN-611F-FF58',
          description: 'Successfully completed a Web Development internship at Apex Skill Technologies (July 1, 2026 – September 25, 2026), awarded on November 14, 2026 with an "Excellent" performance rating. Contributed to live project work, fulfilled all assigned responsibilities with professionalism, and demonstrated consistent initiative.'
        },
        {
          name: 'Web Development Internship — Certificate of Project Completion (Mini & Major Project)',
          organization: 'Apex Skill Technologies',
          year: '2026',
          credentialId: 'CERT-PJ-CF70-C32C',
          certificateImage: '/assets/certs/cert_apex_project_completion.png',
          verificationUrl: 'https://app.apexskilltech.com/verify/CERT-PJ-CF70-C32C',
          description: 'Successfully completed both the Mini Project and Major Project with excellence during the Web Development internship program at Apex Skill Technologies (July 1, 2026 – September 25, 2026), awarded on November 14, 2026. Demonstrated strong analytical skills, technical expertise, and dedication.'
        },
        {
          name: 'Tata Imagination Challenge 2026 — Tata Quiz (Certificate of Participation)',
          organization: 'Tata Group (via Unstop)',
          year: '2026',
          credentialId: '',
          certificateImage: '/assets/certs/cert_tata_imagination_2026.png',
          verificationUrl: 'https://unstop.com/certificate-preview/37a7fda1-2943-459b-8498-838e8e503f0f',
          description: 'Participated in the Tata Quiz of the Tata Imagination Challenge 2026, organised by Tata Group via Unstop, representing Teegala Krishna Reddy Engineering College (TKR), Hyderabad.'
        },
        {
          name: 'EF SET English Certificate — C1 Advanced',
          organization: 'EF Standard English Test (EF SET)',
          year: '2026',
          credentialId: '',
          certificateImage: '/assets/certs/cert_ef_set.png',
          verificationUrl: 'https://cert.efset.org/Rtk7rD',
          description: 'Achieved an EF SET score of 70/100, corresponding to C1 Advanced according to the Common European Framework of Reference for Languages (CEFR). The certificate evaluates English proficiency across reading, listening, writing, and speaking.'
        },
        {
          name: 'Generative AI Essentials: Using LLMs to Work with Data',
          organization: 'IBM SkillsBuild',
          year: '2026',
          credentialId: '',
          certificateImage: '/assets/certs/cert_ibm_genai.png',
          verificationUrl: 'https://www.credly.com/go/PpIWrNI',
          description: 'Completed the Generative AI Essentials: Using LLMs to Work with Data certification through IBM SkillsBuild. The certification demonstrates foundational knowledge of using Large Language Models (LLMs) and generative AI concepts to work with data.'
        },
        {
          name: 'Full Stack Web Development Internship',
          organization: 'Kinetrexa Software Private Limited',
          year: '2026',
          credentialId: 'KTS00920265166',
          certificateImage: '/assets/certs/cert_kinetrexa.png',
          verificationUrl: '',
          description: 'Successfully completed a Full Stack Web Development Internship at Kinetrexa Software Private Limited. The internship involved working on real-world projects while demonstrating technical skills, dedication, and professional development in full-stack web development.'
        },
        {
          name: 'Internet of Things (IoT) — Certificate of Internship',
          organization: 'Emertxe',
          year: '2026',
          credentialId: 'EI26_017',
          certificateImage: '/assets/certs/cert_emertxe_iot.png',
          verificationUrl: '',
          description: 'Successfully completed an online internship in Internet of Things (IoT) and demonstrated practical implementation skills through the project "Edge AI Based Smart EV Charging Station Optimizer." The internship provided practical exposure to IoT concepts and their application in an intelligent EV charging optimization system.'
        },
        {
          name: 'Web Development Internship – Certificate of Completion',
          organization: 'CodSoft',
          year: '2026',
          credentialId: '2a6ea73',
          certificateImage: '/assets/certs/cert_codsoft.png',
          verificationUrl: 'https://www.codsoft.in/',
          description: 'Successfully completed a 4-week virtual internship program in Web Development at CodSoft. The internship provided practical exposure to web development tasks and projects, with an emphasis on applying technical skills to real-world development activities. Skills/Area: Web Development, Frontend Development, Practical Project Implementation, Web Application Development.'
        },
        {
          name: 'National Internship Program – Certificate of Completion',
          organization: 'Pegasystems Worldwide India Private Limited',
          year: '2026',
          credentialId: 'PEGA-SW-NIP-2026-697',
          certificateImage: '/assets/certs/cert_pega_nip.png',
          verificationUrl: '',
          description: 'Successfully completed the National Internship Program sponsored by Pegasystems Worldwide India Private Limited in collaboration with SmartBridge. The program provided 60 hours of industry-integrated learning with hands-on exposure to workflow automation, low-code technologies, and real-world project implementation.'
        },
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
        fileSize: '146 KB',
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
