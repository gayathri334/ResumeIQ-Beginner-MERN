// Import the packages required by the backend.
import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();

// Middleware: allow frontend requests and read JSON request data.
app.use(cors());
app.use(express.json());

// 1. Create a simple MongoDB model for a resume.
const resumeSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: String,
  phone: String,
  address: String,
  role: String,
  summary: String,
  education: String,
  experience: String,
  skills: String
}, { timestamps: true });

const Resume = mongoose.model('Resume', resumeSchema);

// 2. Test route to check whether the backend is running.
app.get('/api/health', (req, res) => {
  res.json({ message: 'ResumeIQ backend is running!' });
});

// 3. Get all saved resumes from MongoDB.
app.get('/api/resumes', async (req, res) => {
  try {
    const resumes = await Resume.find().sort({ createdAt: -1 });
    res.json(resumes);
  } catch (error) {
    res.status(500).json({ error: 'Could not get resumes.' });
  }
});

// 4. Save a new resume in MongoDB.
app.post('/api/resumes', async (req, res) => {
  try {
    const newResume = new Resume(req.body);
    const savedResume = await newResume.save();
    res.status(201).json(savedResume);
  } catch (error) {
    res.status(400).json({ error: 'Please enter a valid name and resume details.' });
  }
});

// 5. Delete a resume using its MongoDB ID.
app.delete('/api/resumes/:id', async (req, res) => {
  try {
    const deletedResume = await Resume.findByIdAndDelete(req.params.id);
    if (!deletedResume) {
      return res.status(404).json({ error: 'Resume not found.' });
    }
    res.json({ message: 'Resume deleted successfully.' });
  } catch (error) {
    res.status(400).json({ error: 'Invalid resume ID.' });
  }
});

// 6. Basic ATS checklist. This is a simple learning example.
app.post('/api/analyze', (req, res) => {
  const text = (req.body.resumeText || '').toLowerCase();

  const checks = [
    { name: 'Contact information', found: text.includes('@') || text.includes('phone') },
    { name: 'Education section', found: text.includes('education') },
    { name: 'Experience section', found: text.includes('experience') || text.includes('work') },
    { name: 'Skills section', found: text.includes('skills') },
    { name: 'Professional summary', found: text.includes('summary') || text.includes('profile') }
  ];

  const passed = checks.filter((item) => item.found).length;
  const score = Math.round((passed / checks.length) * 100);

  res.json({
    score,
    checks,
    message: `You completed ${passed} out of ${checks.length} basic resume checks.`
  });
});

// Start the server after connecting to MongoDB.
const PORT = process.env.PORT || 4000;
const MONGODB_URI = process.env.MONGODB_URI;

async function startServer() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB');

    app.listen(PORT, () => {
      console.log(`Server running at http://localhost:${PORT}`);
    });
  } catch (error) {
    console.log('MongoDB connection failed:', error.message);
    process.exit(1);
  }
}

startServer();
