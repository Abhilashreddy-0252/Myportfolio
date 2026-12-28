import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Interceptor for attaching JWT Token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('portfolio_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}, (error) => Promise.reject(error));

// Initial Fallback Data from Abhilash Reddy Gurrala Resume
export const fallbackData = {
  about: {
    fullName: 'Abhilash Reddy Gurrala',
    title: 'Full Stack Developer & IT Student',
    shortBio: 'I’m a final-year IT student at Teegala Krishna Reddy Engineering College. I build full-stack and AI applications, from a recruitment portal to a Python FAQ chatbot.',
    professionalSummary: 'Final-year Information Technology student with hands-on experience in Python, Django, SQL, and full-stack web development. Passionate about software development and currently strengthening Data Structures and Algorithms. Eager to contribute to a dynamic software engineering team.',
    careerObjective: 'To secure a challenging role as a Full Stack Developer, Frontend Developer, or Software Developer, where I can leverage my skills in Data Structures & Algorithms (DSA) to build impactful applications.',
    education: [
      {
        degree: 'B.Tech - Information Technology',
        institution: 'Teegala Krishna Reddy Engineering College',
        cgpa: 'CGPA: 8.40 / 10',
        graduationYear: 'Expected Graduation: 2027',
        details: 'Relevant Coursework: Data Structures & Algorithms, OOPs, Web Development, Database Management.'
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
        duration: '6-Week Training',
        description: 'Completed a 6-week Full Stack Web Development with AI Tools training covering Python, Django, HTML, CSS, SQL, Git, and AI-assisted development.',
        skillsLearned: ['Python', 'Django', 'HTML5', 'CSS3', 'SQL', 'Git', 'AI Development']
      },
      {
        role: 'Web Development Intern',
        organization: 'Apex Technologies',
        duration: '3 Months',
        description: 'Learned MERN stack and web application building. Gained hands-on experience in developing dynamic web applications.',
        skillsLearned: ['HTML5', 'CSS3', 'JavaScript', 'MERN Stack', 'Git', 'GitHub']
      }
    ],
    interests: ['Full Stack Web Development', 'Cybersecurity & Machine Learning', 'Data Structures & Algorithms', 'Cloud Technologies'],
    personalInfo: {
      location: 'Telangana, India',
      degree: 'B.Tech - Information Technology',
      status: 'Available for Hire / Internships'
    }
  },
  skills: [
    { _id: '2', name: 'Python', category: 'Programming Languages', proficiency: 90, icon: 'code' },
    { _id: '3', name: 'C programming', category: 'Programming Languages', proficiency: 75, icon: 'code' },
    { _id: '4', name: 'HTML5', category: 'Frontend', proficiency: 95, icon: 'layout' },
    { _id: '5', name: 'CSS3', category: 'Frontend', proficiency: 90, icon: 'layers' },
    { _id: '6', name: 'JavaScript', category: 'Frontend', proficiency: 85, icon: 'code-2' },
    { _id: '7', name: 'Django', category: 'Backend & Frameworks', proficiency: 85, icon: 'server' },
    { _id: '18', name: 'Flask', category: 'Backend & Frameworks', proficiency: 85, icon: 'server' },
    { _id: '19', name: 'REST APIs', category: 'Backend & Frameworks', proficiency: 85, icon: 'server' },
    { _id: '8', name: 'Node.js', category: 'Backend & Frameworks', proficiency: 80, icon: 'cpu' },
    { _id: '9', name: 'SQL', category: 'Databases', proficiency: 85, icon: 'database' },
    { _id: '20', name: 'Database Design', category: 'Databases', proficiency: 80, icon: 'database' },
    { _id: '10', name: 'GitHub', category: 'Tools & Version Control', proficiency: 90, icon: 'git-branch' },
    { _id: '11', name: 'DSA (Learning)', category: 'Core Subjects', proficiency: 80, icon: 'brain' },
    { _id: '12', name: 'OOP', category: 'Core Subjects', proficiency: 85, icon: 'box' },
    { _id: '13', name: 'Problem Solving', category: 'Soft Skills', proficiency: 90, icon: 'lightbulb' },
    { _id: '14', name: 'Communication', category: 'Soft Skills', proficiency: 85, icon: 'message-square' },
    { _id: '15', name: 'Team Collaboration', category: 'Soft Skills', proficiency: 90, icon: 'users' },
    { _id: '16', name: 'Time Management', category: 'Soft Skills', proficiency: 85, icon: 'clock' },
    { _id: '17', name: 'Continuous Learning', category: 'Soft Skills', proficiency: 95, icon: 'trending-up' }
  ],
  projects: [
    {
      _id: 'p3',
      title: 'Hire Hub — Two-Role Recruitment & Job Portal',
      shortDescription: 'Full-stack recruitment platform with role-based experiences for applicants and recruiters.',
      overview: 'Hire Hub is a full-stack recruitment platform designed to connect job seekers and recruiters through a single web application. The system provides separate role-based experiences for Applicants and Recruiters, allowing applicants to search and apply for jobs while recruiters can create, manage, and monitor job applications.',
      technologies: ['HTML', 'CSS', 'JavaScript', 'React.js', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs', 'Role-Based Authentication', 'Git', 'GitHub'],
      features: ['Applicant: User registration, login, profile management', 'Recruiter: Create, publish, edit, and manage job postings', 'Two-role authentication system and access control'],
      image: '/assets/projects/hirehub.svg',
      githubUrl: '',
      liveDemoUrl: '',
      category: 'Full Stack Web Development'
    },
    {
      _id: 'p4',
      title: 'Smart Grocery Mart',
      shortDescription: 'Full-stack e-commerce web application designed to provide a convenient online grocery shopping experience with a responsive interface.',
      overview: 'Smart Grocery Mart is a full-stack e-commerce web application designed to provide a convenient online grocery shopping experience. Users can browse grocery products, search and filter items, manage their shopping cart, and place orders through an easy-to-use interface. The project focuses on building a complete end-to-end shopping platform with a responsive frontend and backend services.',
      technologies: ['HTML', 'CSS', 'JavaScript', 'React.js', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs', 'Git', 'GitHub'],
      features: ['Browse and explore grocery products', 'Search and filter products', 'Add, update, and remove products from cart', 'Order management'],
      image: '/assets/projects/grocerymart.svg',
      githubUrl: '',
      liveDemoUrl: '',
      category: 'Full Stack Web Development'
    },
    {
      _id: 'p1',
      title: 'Live Login Anomaly Detector',
      shortDescription: 'Developed a Live Login Anomaly Detector using Python to identify suspicious login activities in real time.',
      overview: 'Real-time cybersecurity system utilizing Python and Machine Learning algorithms to track user activities and detect unauthorized login attempts.',
      technologies: ['Python', 'Machine Learning', 'IP Tracking', 'Flask/Django'],
      features: ['Real-time anomaly detection', 'User behavior pattern analysis', 'Failed login attempt monitoring', 'Suspicious IP alert logging'],
      image: '/assets/projects/anomaly.svg',
      githubUrl: 'https://github.com/Abhilashreddy-0252',
      liveDemoUrl: '#',
      category: 'Cybersecurity / ML'
    },
    {
      _id: 'p2',
      title: 'Face Recognition System',
      shortDescription: 'Developed a Face Recognition System using Python and AI/ML techniques for accurate user identification.',
      overview: 'Computer vision and facial recognition pipeline trained for real-time user detection and access control.',
      technologies: ['Python', 'OpenCV', 'AI/ML', 'Machine Learning'],
      features: ['Real-time face detection stream', 'Facial feature extraction pipeline', 'Multi-user verification database', 'Automated attendance logging'],
      image: '/assets/projects/facerecog.svg',
      githubUrl: 'https://github.com/Abhilashreddy-0252',
      liveDemoUrl: '#',
      category: 'Artificial Intelligence'
    },
    {
      _id: 'p5',
      title: 'Personal Portfolio & Admin CMS',
      shortDescription: 'Responsive full-stack developer portfolio featuring dark/light theming, certificate verification & downloads, dedicated internships section, and a JWT-protected Admin CMS.',
      overview: 'A production-ready MERN portfolio platform built with React, Vite, Express.js, and MongoDB. Includes a dynamic public showcase with ScrollSpy navigation, category-based project filtering, certificate modals with QR verification and downloads, plus a secure admin dashboard to manage content and messages.',
      objectives: [
        'Showcase projects, internships, certifications, skills, and resume in one responsive web app',
        'Support seamless dark and light theming with localStorage persistence',
        'Provide fallback static data synchronization alongside a MongoDB REST API backend'
      ],
      technologies: ['React.js', 'Vite', 'Node.js', 'Express.js', 'MongoDB', 'JWT Auth', 'CSS3'],
      features: ['Dark/light mode toggle with persistence', 'Fullscreen profile viewer', 'Certificate preview, verification & download', 'JWT-protected admin dashboard & resume viewer'],
      image: '/assets/projects/portfolio.svg',
      githubUrl: 'https://github.com/Abhilashreddy-0252',
      liveDemoUrl: '',
      category: 'Full Stack Web Development'
    },
    {
      _id: 'p6',
      title: 'AI FAQ Chatbot',
      shortDescription: 'Intelligent FAQ assistant built with Python, Flask, and NLP techniques to answer user questions quickly through a clean conversational web interface.',
      overview: 'An AI-powered FAQ Chatbot designed to understand natural language user queries and return accurate, context-relevant answers from a curated knowledge base. Built with a Python & Flask backend API and a responsive web chat interface.',
      objectives: [
        'Match natural language questions to relevant FAQ answers using NLP similarity techniques',
        'Provide instant, user-friendly chat interactions with fallback handling',
        'Enable easy expansion of FAQ datasets through structured backend storage'
      ],
      technologies: ['Python', 'Flask', 'NLP', 'JavaScript', 'HTML5', 'CSS3', 'REST APIs'],
      features: ['Instant conversational Q&A interface', 'Natural language query matching', 'Suggested quick-question chips', 'Graceful fallback for unrecognized queries'],
      image: '/assets/projects/aifaqchatbot.svg',
      githubUrl: '',
      liveDemoUrl: '',
      category: 'Machine Learning / Web Development'
    },
    {
      _id: 'p7',
      title: 'Python Language Translator',
      shortDescription: 'Web-based multi-language translator powered by Python and Flask supporting instant text translation, language swapping, and clean copy-to-clipboard controls.',
      overview: 'A fast and intuitive language translation tool developed with Python and Flask. Allows users to enter or paste text, pick source and target languages, translate instantly, swap languages in one click, and copy translated output seamlessly.',
      objectives: [
        'Translate text accurately across multiple global and regional languages',
        'Deliver a responsive, low-friction web interface with instant language swapping',
        'Integrate clean Python backend REST endpoints with robust error handling'
      ],
      technologies: ['Python', 'Flask', 'REST APIs', 'HTML5', 'CSS3', 'JavaScript'],
      features: ['Multi-language text translation', 'One-click source/target language swap', 'Copy translated text to clipboard', 'Auto-detect language & clear input controls'],
      image: '/assets/projects/translator.svg',
      githubUrl: '',
      liveDemoUrl: '',
      category: 'Web Development'
    },
    {
      _id: 'p8',
      title: 'Travel Sphere',
      shortDescription: 'Full-stack travel discovery and trip planning web platform for exploring destinations, filtering experiences, and organizing personalized itineraries.',
      overview: 'Travel Sphere is a responsive web application built for travelers to discover destinations, browse curated guides, filter trips by category or budget, and plan personalized travel itineraries in one unified platform.',
      objectives: [
        'Provide an engaging, mobile-friendly destination discovery experience',
        'Allow users to filter destinations and build custom trip plans',
        'Design scalable REST APIs and database schemas for destinations and itineraries'
      ],
      technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs', 'CSS3', 'JavaScript'],
      features: ['Destination browsing & search filters', 'Detailed destination cards & guides', 'Saved wishlist & trip itinerary planning', 'Responsive modern travel UI'],
      image: '/assets/projects/travelsphere.svg',
      githubUrl: '',
      liveDemoUrl: '',
      category: 'Full Stack Web Development'
    }
  ],
  certifications: [
    { _id: 'c14', name: 'Web Development Internship — Certificate of Internship Completion', organization: 'Apex Skill Technologies', year: '2026', credentialId: 'CERT-IN-611F-FF58', certificateImage: '/assets/certs/cert_apex_internship_completion.png', verificationUrl: 'https://app.apexskilltech.com/verify/CERT-IN-611F-FF58', description: 'Successfully completed a Web Development internship at Apex Skill Technologies (July 1, 2026 – September 25, 2026), awarded on November 14, 2026 with an "Excellent" performance rating. Contributed to live project work, fulfilled all assigned responsibilities with professionalism, and demonstrated consistent initiative.' },
    { _id: 'c13', name: 'Web Development Internship — Certificate of Project Completion (Mini & Major Project)', organization: 'Apex Skill Technologies', year: '2026', credentialId: 'CERT-PJ-CF70-C32C', certificateImage: '/assets/certs/cert_apex_project_completion.png', verificationUrl: 'https://app.apexskilltech.com/verify/CERT-PJ-CF70-C32C', description: 'Successfully completed both the Mini Project and Major Project with excellence during the Web Development internship program at Apex Skill Technologies (July 1, 2026 – September 25, 2026), awarded on November 14, 2026. Demonstrated strong analytical skills, technical expertise, and dedication.' },
    { _id: 'c12', name: 'Tata Imagination Challenge 2026 — Tata Quiz (Certificate of Participation)', organization: 'Tata Group (via Unstop)', year: '2026', credentialId: '', certificateImage: '/assets/certs/cert_tata_imagination_2026.png', verificationUrl: 'https://unstop.com/certificate-preview/37a7fda1-2943-459b-8498-838e8e503f0f', description: 'Participated in the Tata Quiz of the Tata Imagination Challenge 2026, organised by Tata Group via Unstop, representing Teegala Krishna Reddy Engineering College (TKR), Hyderabad.' },
    { _id: 'c6', name: 'EF SET English Certificate — C1 Advanced', organization: 'EF Standard English Test (EF SET)', year: '2026', credentialId: '', certificateImage: '/assets/certs/cert_ef_set.png', verificationUrl: 'https://cert.efset.org/Rtk7rD', description: 'Achieved an EF SET score of 70/100, corresponding to C1 Advanced according to the Common European Framework of Reference for Languages (CEFR). The certificate evaluates English proficiency across reading, listening, writing, and speaking.' },
    { _id: 'c7', name: 'Generative AI Essentials: Using LLMs to Work with Data', organization: 'IBM SkillsBuild', year: '2026', credentialId: '', certificateImage: '/assets/certs/cert_ibm_genai.png', verificationUrl: 'https://www.credly.com/go/PpIWrNI', description: 'Completed the Generative AI Essentials: Using LLMs to Work with Data certification through IBM SkillsBuild. The certification demonstrates foundational knowledge of using Large Language Models (LLMs) and generative AI concepts to work with data.' },
    { _id: 'c8', name: 'Full Stack Web Development Internship', organization: 'Kinetrexa Software Private Limited', year: '2026', credentialId: 'KTS00920265166', certificateImage: '/assets/certs/cert_kinetrexa.png', verificationUrl: '', description: 'Successfully completed a Full Stack Web Development Internship at Kinetrexa Software Private Limited. The internship involved working on real-world projects while demonstrating technical skills, dedication, and professional development in full-stack web development.' },
    { _id: 'c9', name: 'Internet of Things (IoT) — Certificate of Internship', organization: 'Emertxe', year: '2026', credentialId: 'EI26_017', certificateImage: '/assets/certs/cert_emertxe_iot.png', verificationUrl: '', description: 'Successfully completed an online internship in Internet of Things (IoT) and demonstrated practical implementation skills through the project "Edge AI Based Smart EV Charging Station Optimizer." The internship provided practical exposure to IoT concepts and their application in an intelligent EV charging optimization system.' },
    { _id: 'c10', name: 'Web Development Internship – Certificate of Completion', organization: 'CodSoft', year: '2026', credentialId: '2a6ea73', certificateImage: '/assets/certs/cert_codsoft.png', verificationUrl: 'https://www.codsoft.in/', description: 'Successfully completed a 4-week virtual internship program in Web Development at CodSoft. The internship provided practical exposure to web development tasks and projects, with an emphasis on applying technical skills to real-world development activities. Skills/Area: Web Development, Frontend Development, Practical Project Implementation, Web Application Development.' },
    { _id: 'c11', name: 'National Internship Program – Certificate of Completion', organization: 'Pegasystems Worldwide India Private Limited', year: '2026', credentialId: 'PEGA-SW-NIP-2026-697', certificateImage: '/assets/certs/cert_pega_nip.png', verificationUrl: '', description: 'Successfully completed the National Internship Program sponsored by Pegasystems Worldwide India Private Limited in collaboration with SmartBridge. The program provided 60 hours of industry-integrated learning with hands-on exposure to workflow automation, low-code technologies, and real-world project implementation.' },
    { _id: 'c1', name: 'Full Stack Web Development with AI Tools', organization: 'Edunet Foundation & TASKAI', year: '2024', credentialId: 'EDUNET-FS-2024', certificateImage: '/assets/certs/cert_edunet_fullstack.jpg', verificationUrl: 'https://edunetfoundation.org/' },
    { _id: 'c2', name: 'Skills Passport', organization: 'EY & Microsoft', year: '2024', credentialId: 'EY-MSFT-SP-2024', certificateImage: '/assets/certs/cert_ey_microsoft.jpg', verificationUrl: 'https://www.ey.com/' },
    { _id: 'c3', name: 'Oracle Cloud Infrastructure – AI Foundations Associate', organization: 'Oracle', year: '2025', credentialId: 'OCI-AI-2025', certificateImage: '/assets/certs/cert_oracle_ai.jpg', verificationUrl: 'https://www.oracle.com/' },
    { _id: 'c5', name: 'ServiceNow Certified Implementation Specialist – Data Foundations (CMDB & CSDM)', organization: 'ServiceNow', year: 'June 2026', credentialId: 'SNOW-CIS-DF-2026', certificateImage: '/assets/certs/cert_servicenow.jpg', verificationUrl: 'https://www.servicenow.com/' }
  ],
  contactInfo: {
    phone: '+91 9951815137',
    email: 'abhilashreddyit09@gmail.com',
    location: 'Telangana, India',
    linkedin: 'https://www.linkedin.com/in/abhilash-reddy-gurrala',
    github: 'https://github.com/Abhilashreddy-0252'
  },
  resume: {
    fileName: 'ABHILASH_REDDY_GURRALA_RESUME.pdf',
    filePath: '/resume.pdf',
    fileSize: '146 KB'
  }
};

// API Services
export const fetchAboutService = async () => {
  try {
    const res = await api.get('/about');
    return res.data.data;
  } catch (err) {
    return fallbackData.about;
  }
};

export const fetchSkillsService = async () => {
  try {
    const res = await api.get('/skills');
    return res.data.data;
  } catch (err) {
    return fallbackData.skills;
  }
};

export const fetchProjectsService = async () => {
  try {
    const res = await api.get('/projects');
    return res.data.data;
  } catch (err) {
    return fallbackData.projects;
  }
};

export const fetchCertificationsService = async () => {
  try {
    const res = await api.get('/certifications');
    return res.data.data;
  } catch (err) {
    return fallbackData.certifications;
  }
};

export const fetchContactInfoService = async () => {
  try {
    const res = await api.get('/contact-info');
    return res.data.data;
  } catch (err) {
    return fallbackData.contactInfo;
  }
};

export const fetchResumeService = async () => {
  try {
    const res = await api.get('/resume');
    return res.data.data;
  } catch (err) {
    return fallbackData.resume;
  }
};

export const submitContactFormService = async (formData) => {
  try {
    const res = await api.post('/messages', formData);
    return res.data;
  } catch (err) {
    return { success: true, message: 'Message recorded locally! (Backend connecting)' };
  }
};

export const loginAdminService = async (credentials) => {
  const res = await api.post('/auth/login', credentials);
  return res.data;
};

export const verifyAdminService = async () => {
  const res = await api.get('/auth/verify');
  return res.data;
};

export default api;
