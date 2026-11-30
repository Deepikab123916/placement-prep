🚀 **Live Demo:** https://placement-prep-ruddy.vercel.app/

💻 **GitHub Repository:** https://github.com/Deepikab123916/placement-prep# 🚀 Placement Prep – AI-Assisted Placement Preparation Platform

Placement Prep is a full-stack web application designed to help students prepare for technical interviews and placement opportunities through AI-assisted learning, coding practice, resume analysis, and job application management.

The platform brings essential placement preparation tools together in one place, helping students organize their preparation and track their progress.
## 📸 Application Preview

### Dashboard
![Placement Prep Dashboard](screenshots/dashboard.png)

### DSA Practice
![DSA Practice](screenshots/dsa-practice.png)

### Online Code Editor
![Online Code Editor](screenshots/code-editor.png)

### Resume Analyzer
![Resume Analyzer](screenshots/resume-analyzer.png)

### Job Application Tracker
![Job Application Tracker](screenshots/job-tracker.png)

## ✨ Features

### 1. User Authentication
- Secure user registration and login.
- Protected routes for authenticated users.

### 2. Dashboard
- Centralized preparation dashboard.
- Overview of preparation progress and coding activity.

### 3. AI Interview Preparation
- Practice interview questions.
- Get AI-assisted interview preparation support.

### 4. DSA Practice
- Practice data structures and algorithms questions.
- Track solved questions.
- Get AI-powered coding hints.

### 5. Online Code Editor
- Monaco-based code editor.
- Supports C++, Python, and Java.
- Execute code and view output.

### 6. Submission History
- View previous coding submissions.
- Track submitted code and execution results.

### 7. Daily Coding Streak
- Track daily coding activity.
- Monitor current and longest streaks.

### 8. Interview Performance Analytics
- Track interview practice attempts.
- View performance statistics and topic-wise analytics.

### 9. Resume Analyzer
- Upload and analyze PDF resumes.
- Identify skills and receive improvement suggestions.

### 10. Job Description Matcher
- Compare your resume against a job description.
- Identify matching and missing skills.
- View a skill-based match percentage.

### 11. Job Application Tracker
- Add and manage job applications.
- Track application statuses, interview dates, and notes.

### 12. Preparation Roadmap
- Create personalized preparation tasks.
- Set deadlines and categories.
- Track completed and pending tasks.

## 🛠️ Tech Stack

| Category | Technologies |
|---|---|
| Frontend | React.js, Vite, CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB |
| Authentication | JWT |
| AI Integration | Google Gemini API |
| Code Editor | Monaco Editor |
| Code Execution | Judge0 CE API |
| Charts | Recharts |
| Resume Processing | Multer, PDF Parse |
| Development Tools | VS Code, Git, GitHub |

## 📁 Project Structure

```text
placement-prep/
│
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── AuthContext.jsx
│   │   └── api.js
│   └── package.json
│
├── server/
│   ├── src/
│   │   ├── config/
│   │   ├── middleware/
│   │   ├── models/
│   │   └── routes/
│   ├── server.js
│   ├── package.json
│   └── .env.example
│
├── .gitignore
├── PLAN.md
└── README.md
```

## ⚙️ Installation and Setup

### Prerequisites

- Node.js 18 or later
- MongoDB installed locally or a MongoDB Atlas account
- Git
- Google Gemini API key for AI-powered features

### 1. Clone the Repository

```bash
git clone https://github.com/Deepikab123916/placement-prep.git
cd placement-prep
```

### 2. Set Up the Backend

```bash
cd server
npm install
```

Create your environment file:

**Windows PowerShell:**
```powershell
Copy-Item .env.example .env
```

Open `server/.env` and configure the required variables:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/placement_prep
JWT_SECRET=your_long_random_secret
CLIENT_ORIGIN=http://localhost:5173
GEMINI_API_KEY=your_gemini_api_key
```

Keep your actual API keys and secrets private.

Start the backend:

```bash
npm run dev
```

Backend URL: `http://localhost:5000`

### 3. Set Up the Frontend

Open a second terminal:

```bash
cd client
npm install
npm run dev
```

Frontend URL: `http://localhost:5173`

### 4. Start Preparing!

1. Open the frontend in your browser.
2. Register a new account.
3. Log in to your dashboard.
4. Explore the placement preparation features.

## 🔐 Environment Variables

| Variable | Description |
|---|---|
| PORT | Backend server port |
| MONGO_URI | MongoDB connection string |
| JWT_SECRET | Secret used for authentication tokens |
| CLIENT_ORIGIN | Frontend application origin |
| GEMINI_API_KEY | Google Gemini API key |

Never commit your actual `.env` file or API credentials to GitHub.

## 🎯 Project Objective

The objective of Placement Prep is to provide students with a centralized platform for technical placement preparation.

It combines coding practice, interview preparation, resume evaluation, job tracking, and progress monitoring to make the placement preparation process more organized and accessible.

## 👩‍💻 Author

**Deepika**

B.Tech – Electronics and Communication Engineering

GitHub: [Deepikab123916](https://github.com/Deepikab123916)

---

⭐ If you find this project useful, consider giving the repository a star!
