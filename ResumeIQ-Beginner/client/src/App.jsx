import { useEffect, useState } from 'react';

const API_URL = 'http://localhost:4000/api';

const emptyResume = {
  name: '', email: '', phone: '', address: '', role: '',
  summary: '', education: '', experience: '', skills: ''
};

function App() {
  const [page, setPage] = useState('dashboard');
  const [resume, setResume] = useState(emptyResume);
  const [savedResumes, setSavedResumes] = useState([]);
  const [message, setMessage] = useState('');
  const [analysis, setAnalysis] = useState(null);

  // Load saved resumes when the application starts.
  useEffect(() => {
    getResumes();
  }, []);

  // Get all resumes from the backend.
  async function getResumes() {
    try {
      const response = await fetch(`${API_URL}/resumes`);
      const data = await response.json();
      if (response.ok) setSavedResumes(data);
    } catch (error) {
      setMessage('Cannot connect to backend. Start the Node.js server.');
    }
  }

  // Update form values when the user types.
  function handleChange(event) {
    const { name, value } = event.target;
    setResume({ ...resume, [name]: value });
  }

  // Send resume details to Express and save them in MongoDB.
  async function saveResume(event) {
    event.preventDefault();

    try {
      const response = await fetch(`${API_URL}/resumes`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(resume)
      });

      const data = await response.json();

      if (!response.ok) {
        setMessage(data.error || 'Could not save resume.');
        return;
      }

      setMessage('Resume saved successfully!');
      setResume(emptyResume);
      getResumes();
      setPage('saved');
    } catch (error) {
      setMessage('Cannot connect to backend. Please check the server.');
    }
  }

  // Delete one saved resume.
  async function deleteResume(id) {
    const confirmDelete = window.confirm('Do you want to delete this resume?');
    if (!confirmDelete) return;

    try {
      const response = await fetch(`${API_URL}/resumes/${id}`, {
        method: 'DELETE'
      });
      if (response.ok) {
        setMessage('Resume deleted.');
        getResumes();
      }
    } catch (error) {
      setMessage('Could not delete resume.');
    }
  }

  // Ask the backend to calculate a basic ATS checklist score.
  async function analyzeResume(event) {
    event.preventDefault();

    try {
      const response = await fetch(`${API_URL}/analyze`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ resumeText: Object.values(resume).join(' ') })
      });
      const data = await response.json();
      if (response.ok) setAnalysis(data);
    } catch (error) {
      setMessage('Cannot connect to backend.');
    }
  }

  function openResume(item) {
    setResume({
      name: item.name || '',
      email: item.email || '',
      phone: item.phone || '',
      address: item.address || '',
      role: item.role || '',
      summary: item.summary || '',
      education: item.education || '',
      experience: item.experience || '',
      skills: item.skills || ''
    });
    setPage('builder');
  }

  return (
    <div className="app">
      <header className="topbar">
        <div className="brand"><span className="brand-icon">R</span> ResumeIQ</div>
        <nav>
          <button onClick={() => setPage('dashboard')}>Dashboard</button>
          <button onClick={() => setPage('builder')}>Resume Builder</button>
          <button onClick={() => setPage('saved')}>Saved Resumes</button>
          <button onClick={() => setPage('analyzer')}>Resume Analyzer</button>
        </nav>
      </header>

      <main className="container">
        {message && (
          <div className="message">
            {message}
            <button onClick={() => setMessage('')}>×</button>
          </div>
        )}

        {page === 'dashboard' && (
          <section>
            <div className="hero">
              <p className="eyebrow">YOUR CAREER STARTS HERE</p>
              <h1>Create a resume that tells your story.</h1>
              <p>Build, save and review your resume in one simple place.</p>
              <button className="primary" onClick={() => setPage('builder')}>Create My Resume</button>
            </div>
            <div className="cards">
              <div className="card"><h3>Resume Builder</h3><p>Enter your details and prepare a professional resume.</p><button onClick={() => setPage('builder')}>Open Builder →</button></div>
              <div className="card"><h3>Resume Analyzer</h3><p>Check whether your resume includes important sections.</p><button onClick={() => setPage('analyzer')}>Analyze Resume →</button></div>
              <div className="card"><h3>Saved Resumes</h3><p>You have {savedResumes.length} saved resume(s).</p><button onClick={() => setPage('saved')}>View Resumes →</button></div>
            </div>
          </section>
        )}

        {page === 'builder' && (
          <section>
            <div className="page-heading"><p className="eyebrow">RESUME BUILDER</p><h1>Enter your details</h1><p>Fill in the form. Your preview updates as you type.</p></div>
            <div className="builder-grid">
              <form className="panel form" onSubmit={saveResume}>
                <h2>Personal Information</h2>
                <label>Full Name<input name="name" value={resume.name} onChange={handleChange} required placeholder="Your full name" /></label>
                <label>Email<input name="email" type="email" value={resume.email} onChange={handleChange} placeholder="you@example.com" /></label>
                <label>Phone<input name="phone" value={resume.phone} onChange={handleChange} placeholder="Phone number" /></label>
                <label>Address<input name="address" value={resume.address} onChange={handleChange} placeholder="City, Country" /></label>
                <label>Job Role<input name="role" value={resume.role} onChange={handleChange} placeholder="Example: Frontend Developer" /></label>
                <h2>Professional Summary</h2>
                <label>Summary<textarea name="summary" value={resume.summary} onChange={handleChange} rows="4" placeholder="Write a short introduction..." /></label>
                <h2>Education</h2>
                <label>Education<textarea name="education" value={resume.education} onChange={handleChange} rows="3" placeholder="Degree, college and year" /></label>
                <h2>Experience</h2>
                <label>Work Experience<textarea name="experience" value={resume.experience} onChange={handleChange} rows="4" placeholder="Role, company and responsibilities" /></label>
                <h2>Skills</h2>
                <label>Skills<textarea name="skills" value={resume.skills} onChange={handleChange} rows="3" placeholder="React, JavaScript, HTML, CSS..." /></label>
                <button className="primary full" type="submit">Save Resume</button>
              </form>

              <div className="panel preview">
                <div className="preview-title"><h2>Live Preview</h2><span>PREVIEW</span></div>
                <div className="paper">
                  <h1>{resume.name || 'Your Name'}</h1>
                  <h3>{resume.role || 'Your Job Title'}</h3>
                  <p className="contact">{[resume.email, resume.phone, resume.address].filter(Boolean).join(' | ') || 'Email | Phone | Address'}</p>
                  <hr />
                  <h4>PROFILE</h4><p>{resume.summary || 'Your professional summary will appear here.'}</p>
                  <h4>EDUCATION</h4><p>{resume.education || 'Your education details will appear here.'}</p>
                  <h4>EXPERIENCE</h4><p>{resume.experience || 'Your work experience will appear here.'}</p>
                  <h4>SKILLS</h4><p>{resume.skills || 'Your skills will appear here.'}</p>
                </div>
                <button className="secondary full" onClick={() => window.print()}>Print / Save as PDF</button>
              </div>
            </div>
          </section>
        )}

        {page === 'saved' && (
          <section>
            <div className="page-heading"><p className="eyebrow">YOUR DOCUMENTS</p><h1>Saved Resumes</h1><p>Resumes stored in your MongoDB database.</p></div>
            {savedResumes.length === 0 ? <div className="panel empty"><h2>No resumes saved yet</h2><p>Create your first resume to see it here.</p><button className="primary" onClick={() => setPage('builder')}>Create Resume</button></div> :
              <div className="saved-list">
                {savedResumes.map((item) => (
                  <article className="saved-card" key={item._id}>
                    <div><h3>{item.name}</h3><p>{item.role || 'Job role not added'}</p><small>{item.email}</small></div>
                    <div className="saved-actions"><button onClick={() => openResume(item)}>Edit</button><button className="delete" onClick={() => deleteResume(item._id)}>Delete</button></div>
                  </article>
                ))}
              </div>
            }
          </section>
        )}

        {page === 'analyzer' && (
          <section>
            <div className="page-heading"><p className="eyebrow">RESUME CHECK</p><h1>Basic Resume Analyzer</h1><p>Enter your resume details to check common resume sections.</p></div>
            <div className="analyzer-grid">
              <form className="panel form" onSubmit={analyzeResume}>
                <label>Paste your resume text<textarea rows="12" value={Object.values(resume).join('\n')} onChange={(e) => setResume({ ...resume, summary: e.target.value })} placeholder="Paste your resume content here..." /></label>
                <button className="primary full">Calculate Score</button>
              </form>
              <div className="panel result">
                <h2>Analysis Result</h2>
                {analysis ? <>
                  <div className="score">{analysis.score}%</div>
                  <p>{analysis.message}</p>
                  <ul>{analysis.checks.map((check) => <li key={check.name}>{check.found ? '✓' : '○'} {check.name}</li>)}</ul>
                  <p className="note">This is a basic educational checklist, not a professional ATS guarantee.</p>
                </> : <p>Submit your resume text to see your checklist score.</p>}
              </div>
            </div>
          </section>
        )}
      </main>
      <footer>ResumeIQ · Beginner MERN Stack Learning Project</footer>
    </div>
  );
}

export default App;
