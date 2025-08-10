# InternHub

# 🚀 Internship Management & Collaboration Platform

InternHub is a **React + Firebase** web application designed to simplify **internship tracking, collaboration, and communication** between students, mentors, and organizations.  
It provides a central hub for managing internship tasks, feedback, and progress reports.

---

## 📌 Features
- **Candidate Flow**
  - Sign up / Log in (Firebase Auth)
  - Create profile
  - Browse and apply to internships
  - View application status and messages from recruiters

- **Recruiter Flow**
  - Sign up / Log in (Firebase Auth)
  - Post internship listings
  - **View applicants** for a job (only applicants where `recruiterId === auth.uid`)
  - **Filter & sort resumes** (by skills, experience, upload date)
  - **Message candidates** and send interview invites
  - Shortlist / Reject / Request more info
- **Real-time & Notifications**
  - Real-time updates using **Firestore**
  - Email notifications using **EmailJS** (or similar) for application and message alerts


---

## 📂 Project Structure
```bash
├── src/
│ ├── Recruiter.js
│ ├── Candidate.js
| ├── CandidateDashboard.js
| ├── RecruiterDashboard.js
│ ├── firebase.js # Firebase config (reads from .env)
│ ├── App.js # Root component
│ └── index.js # Entry point
├── public/ # Static files
├── .env # Environment variables (not committed)
├── .gitignore # Ignored files
├── package.json # Dependencies & scripts
└── README.md # Project documentation

```

## 📦 Installation & Setup
  ```bash
git clone https://github.com/yashch1511/InternHub.git
cd InternHub
```

## Install dependencies
```bash
npm install
```
## Create .env file in the project root:
 ```bash
REACT_APP_FIREBASE_API_KEY=your_api_key
REACT_APP_FIREBASE_AUTH_DOMAIN=your_auth_domain
REACT_APP_FIREBASE_PROJECT_ID=your_project_id
REACT_APP_FIREBASE_STORAGE_BUCKET=your_storage_bucket
REACT_APP_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
REACT_APP_FIREBASE_APP_ID=your_app_id
REACT_APP_FIREBASE_MEASUREMENT_ID=your_measurement_id
```

## Start the development server
```bash
npm start
```

## 📖 Learning Resources
- [React Documentation](https://react.dev)
- [Firebase Documentation](https://firebase.google.com/docs)

