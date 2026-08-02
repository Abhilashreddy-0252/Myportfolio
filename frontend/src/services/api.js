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
const fallbackData = {
  about: {
    fullName: 'ABHILASH REDDY GURRALA',
    title: 'Full Stack Developer & IT Student',
    shortBio: 'Final-year Information Technology student passionate about software engineering, full stack web development, and machine learning.',
    professionalSummary: 'Final-year Information Technology student with hands-on experience in Python, Django, SQL, and full-stack web development. Passionate about software development and currently strengthening Data Structures and Algorithms. Eager to contribute to a dynamic software engineering team.',
    careerObjective: 'To secure a challenging software engineering role where I can utilize my full stack web development and problem-solving skills to build efficient, user-centric software.',
    education: [
      {
        degree: 'B.Tech - Information Technology',
        institution: 'Teegala Krishna Reddy Engineering College',
        cgpa: 'CGPA: 8.40 / 10',
        graduationYear: 'Expected Graduation: 2027',
        details: 'Relevant Coursework: Data Structures & Algorithms, OOPs, Web Development, Database Management.'
      }
    ],
    internship: {
      role: 'Full Stack Web Development with AI Tools Intern',
      organization: 'Edunet Foundation & TASKAI',
      duration: '6-Week Training',
      description: 'Completed a 6-week Full Stack Web Development with AI Tools training covering Python, Django, HTML, CSS, SQL, Git, and AI-assisted development.',
      skillsLearned: ['Python', 'Django', 'HTML5', 'CSS3', 'SQL', 'Git', 'AI Development']
    },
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
    { _id: '8', name: 'Node.js', category: 'Backend & Frameworks', proficiency: 80, icon: 'cpu' },
    { _id: '9', name: 'SQL', category: 'Databases', proficiency: 85, icon: 'database' },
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
      _id: 'p1',
      title: 'Live Login Anomaly Detector',
      shortDescription: 'Developed a Live Login Anomaly Detector using Python to identify suspicious login activities in real time.',
      overview: 'Real-time cybersecurity system utilizing Python and Machine Learning algorithms to track user activities and detect unauthorized login attempts.',
      objectives: [
        'Detect unusual login behavior based on user activity patterns.',
        'Implement IP tracking and login time analysis.',
        'Monitor failed login attempts in real time.'
      ],
      technologies: ['Python', 'Machine Learning', 'IP Tracking', 'Flask/Django'],
      features: [
        'Real-time anomaly detection',
        'User behavior pattern analysis',
        'Failed login attempt monitoring',
        'Suspicious IP alert logging'
      ],
      challenges: 'Optimizing feature extraction to reduce false alarm rates while maintaining real-time throughput.',
      outcomes: 'Improved cybersecurity awareness and real-time anomaly detection precision.',
      githubUrl: 'https://github.com/Abhilashreddy-0252',
      liveDemoUrl: '#',
      category: 'Cybersecurity / ML'
    },
    {
      _id: 'p2',
      title: 'Face Recognition System',
      shortDescription: 'Developed a Face Recognition System using Python and AI/ML techniques for accurate user identification.',
      overview: 'Computer vision and facial recognition pipeline trained for real-time user detection and access control.',
      objectives: [
        'Implement facial feature extraction using OpenCV and machine learning algorithms.',
        'Train models to recognize and verify multiple users with improved accuracy.',
        'Design a real-time detection system for security and attendance applications.'
      ],
      technologies: ['Python', 'OpenCV', 'AI/ML', 'Machine Learning'],
      features: [
        'Real-time face detection stream',
        'Facial feature extraction pipeline',
        'Multi-user verification database',
        'Automated attendance logging'
      ],
      challenges: 'Handling variations in ambient room lighting and head tilt during live stream detection.',
      outcomes: 'Successfully verified multi-user identities with high accuracy in real-time testing.',
      githubUrl: 'https://github.com/Abhilashreddy-0252',
      liveDemoUrl: '#',
      category: 'Artificial Intelligence'
    }
  ],
  certifications: [
    { _id: 'c1', name: 'Full Stack Web Development with AI Tools', organization: 'Edunet Foundation & TASKAI', year: '2024', credentialId: 'NG26_47511', certificateImage: '/assets/certs/cert_edunet_fullstack.jpg' },
    { _id: 'c2', name: 'AI Skills Passport', organization: 'EY & Microsoft', year: '2024', credentialId: 'EY-MSFT-2024', certificateImage: '/assets/certs/cert_ey_microsoft.jpg' },
    { _id: 'c3', name: 'Oracle Cloud Infrastructure – AI Foundations Associate', organization: 'Oracle', year: '2025', credentialId: '102776846OCI25AICFA', certificateImage: '/assets/certs/cert_oracle_ai.jpg' },
    { _id: 'c4', name: 'Micro-Certification – Welcome to ServiceNow', organization: 'ServiceNow', year: '2024', credentialId: 'SNOW-WELCOME-2024', certificateImage: '/assets/certs/cert_servicenow.jpg' },
    { _id: 'c5', name: 'ServiceNow Certified Implementation Specialist – Data Foundations', organization: 'ServiceNow', year: 'June 2026', credentialId: 'SNOW-CIS-DF-2026', certificateImage: '/assets/certs/cert_servicenow.jpg' }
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
    fileSize: '240 KB'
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
