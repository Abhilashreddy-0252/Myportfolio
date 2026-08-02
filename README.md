# Full-Stack Portfolio Website & Admin Dashboard

A complete, production-ready, responsive Full-Stack Portfolio Website for **Abhilash Reddy Gurrala** built with modern web technologies: **React.js, Node.js, Express.js, MongoDB, JWT Authentication, and Multer file uploads**.

The application automatically seeds initial data directly from **Abhilash Reddy Gurrala's resume**, while allowing every section to be dynamically managed through a secure **Admin Dashboard**.

---

## 🌟 Key Features

- **Pristine Light Theme UI**: White background, royal blue accents (`#2563eb`), slate typography, rounded cards (`12px-16px`), soft shadows, and clean hover micro-interactions.
- **Fixed Responsive Navbar**: Active link highlighting (ScrollSpy), mobile drawer menu, and smooth scrolling anchor links.
- **Hero Section**: Profile avatar card, full name, professional title, introduction, social badges (LinkedIn, GitHub, Email, Phone), "Hire Me", and "Download Resume" CTA buttons.
- **About Section**: Professional summary, B.Tech Education details, 6-week Edunet Foundation & TASKAI Internship training, Career Objective, and Areas of Interest.
- **Skills Section**: Categorized skills (Programming Languages, Frontend, Backend & Frameworks, Databases, Tools & Version Control, Core Subjects, Soft Skills) with interactive category filtering and animated proficiency progress bars.
- **Projects Section**: Search bar & category filter, interactive project cards, live links (GitHub & Live Demo), and a **View Details Modal** showing overview, objectives, tech stack, key features, technical challenges, and outcomes.
- **Certifications Section**: Verification cards displaying credential IDs, issuing organizations, year, and detailed modal popups. Pre-populated with EY/Microsoft, Oracle, ServiceNow, and Edunet certifications.
- **Resume Section**: Embedded PDF previewer, Download Resume button, and Fullscreen view.
- **Contact Section**: Phone (+91 9951815137), Email (abhilashreddyit09@gmail.com), Location (Telangana, India), social links, and an **Interactive Contact Form**. Submitted messages are saved in MongoDB and visible in the Admin Dashboard.
- **Secure Admin Dashboard**:
  - JWT Authentication with bcrypt hashed passwords.
  - Sidebar navigation: Dashboard Overview, About Manager, Skills Manager, Projects Manager, Certifications Manager, Resume Manager (PDF Uploads), Contact Info Manager, Messages Inbox, and Profile Settings.
  - Complete CRUD (Create, Read, Update, Delete) capability without touching source code.

---

## 🛠️ Technology Stack

| Layer | Technology |
| :--- | :--- |
| **Frontend** | React.js (18), Vite, Vanilla CSS3, Lucide Icons, Axios |
| **Backend** | Node.js, Express.js, MVC Architecture |
| **Database** | MongoDB & Mongoose ORM |
| **Authentication** | JSON Web Tokens (JWT) & `bcryptjs` Password Hashing |
| **File Uploads** | Multer Middleware (Images & PDF Resumes) |

---

## 🔑 Default Admin Credentials

Upon launching the backend, the database auto-seeds the initial admin credentials:
- **Email**: `admin@portfolio.com`
- **Password**: `Admin@12345`

---

## 🚀 Getting Started & Installation

### 1. Prerequisites
- Node.js (v16.0 or higher)
- npm or yarn
- MongoDB (Running locally on `mongodb://127.0.0.1:27017/portfolio_db` or MongoDB Atlas URI)

### 2. Backend Setup
```bash
cd backend
npm install
npm run seed     # Manually seed initial resume data (or auto-seeds on server launch)
npm run dev      # Launches Express API on http://localhost:5000
```

### 3. Frontend Setup
```bash
cd frontend
npm install
npm run dev      # Launches React app on http://localhost:3000
```

---

## 📁 Project Structure

```
Myprotofolio/
├── backend/
│   ├── config/db.js          # MongoDB Mongoose Connection
│   ├── controllers/          # Business logic for all modules
│   ├── middleware/           # JWT Protection & Multer Uploads
│   ├── models/               # Schemas (Admin, About, Skill, Project, Cert, Resume, Contact, Message)
│   ├── routes/               # Express API Endpoint Routes
│   ├── seed.js               # Initial Resume Seeder Script
│   ├── uploads/              # Uploaded PDF & Image Files
│   ├── server.js             # Entry Point Server File
│   └── package.json
│
├── frontend/
│   ├── public/               # Static assets & sample resume PDF
│   ├── src/
│   │   ├── admin/            # Admin Management Components & Sub-tabs
│   │   ├── components/       # Public UI Section Components (Navbar, Hero, Projects, Modal, etc.)
│   │   ├── context/          # JWT Auth Context & State
│   │   ├── pages/            # HomePage, AdminLoginPage, AdminDashboardPage
│   │   ├── services/         # Central Axios API Service Client
│   │   ├── styles/           # Clean Light Theme CSS Variables & Resets
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── vite.config.js
│   └── package.json
└── README.md
```

---

## 📡 REST API Reference

### Auth Endpoints
- `POST /api/auth/login` - Admin Login (returns JWT Token)
- `GET /api/auth/verify` - Verify Active Admin Token
- `PUT /api/auth/change-password` - Change Admin Password

### Public & Admin Data Endpoints
- `GET /api/about` | `PUT /api/about`
- `GET /api/skills` | `POST /api/skills` | `PUT /api/skills/:id` | `DELETE /api/skills/:id`
- `GET /api/projects` | `POST /api/projects` | `PUT /api/projects/:id` | `DELETE /api/projects/:id`
- `GET /api/certifications` | `POST /api/certifications` | `PUT /api/certifications/:id` | `DELETE /api/certifications/:id`
- `GET /api/resume` | `POST /api/resume/upload`
- `GET /api/contact-info` | `PUT /api/contact-info`
- `POST /api/messages` - Submit Public Message
- `GET /api/messages` | `PUT /api/messages/:id/read` | `DELETE /api/messages/:id` (Admin Only)

---

## 📄 License
This project is open-source and free to customize.
