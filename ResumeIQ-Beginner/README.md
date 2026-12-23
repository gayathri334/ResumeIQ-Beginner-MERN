# ResumeIQ – Beginner MERN Stack Version

A simplified learning version of ResumeIQ built with:
- HTML5 – page structure (`client/index.html`)
- CSS3 – styling (`client/src/style.css`)
- JavaScript + React – frontend (`client/src`)
- Node.js + Express – backend (`server`)
- MongoDB + Mongoose – database

## Features
1. Create a resume with personal details, education, experience and skills.
2. Preview the resume.
3. Save and retrieve resumes from MongoDB.
4. Delete saved resumes.
5. Run a simple rule-based ATS checklist and score.
6. Dashboard navigation.

> Learning version: The ATS score is a basic checklist, not a real employer ATS prediction. This version intentionally does not include the original project's advanced AI, OCR, Google OAuth, authentication, live job feeds or learning-roadmap services. Do not store private personal information in this demo without adding authentication and access controls.

## Requirements
- Node.js 18 or newer
- MongoDB Community Server running locally, or a MongoDB Atlas connection string

## 1. Configure the backend
Open a terminal:

```bash
cd server
npm install
```

Create `server/.env` by copying `.env.example`, then set your MongoDB connection string:

```env
PORT=4000
MONGODB_URI=mongodb://127.0.0.1:27017/resumeiq_beginner
```

Start the backend:

```bash
npm run dev
```

Backend address: `http://localhost:4000`  
Health check: `http://localhost:4000/api/health`

## 2. Start the frontend
Open a second terminal:

```bash
cd client
npm install
npm run dev
```

Open the Vite URL shown in the terminal, usually `http://localhost:5173`.

## Folder structure

```text
ResumeIQ-Beginner/
├── client/
│   ├── index.html
│   ├── package.json
│   └── src/
│       ├── main.jsx
│       ├── App.jsx
│       └── style.css
└── server/
    ├── .env.example
    ├── package.json
    └── server.js
```

## How the app works
1. React collects resume details from the form.
2. React sends the details to Express using `fetch()`.
3. Express receives the request through an API route.
4. Mongoose saves the resume in MongoDB.
5. React requests the saved resumes and displays them.

## API routes

| Method | Route | Purpose |
|---|---|---|
| GET | `/api/health` | Check server |
| GET | `/api/resumes` | Get all resumes |
| POST | `/api/resumes` | Save a resume |
| DELETE | `/api/resumes/:id` | Delete a resume |
| POST | `/api/analyze` | Calculate basic ATS score |

## Beginner learning order
1. Read `client/index.html`.
2. Read `client/src/style.css`.
3. Read `client/src/App.jsx` and understand React state.
4. Read `server/server.js` and understand Express routes.
5. Learn the `Resume` schema and MongoDB operations in `server/server.js`.
