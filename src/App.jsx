import React, { useState } from 'react';

// Sample initial data for the dashboard
const initialIssues = [
  {
    id: 1,
    location: 'Central Park Entrance',
    description: 'A large pile of garbage bags left near the park entrance. It is starting to smell.',
    status: 'Pending',
    photo: '/sample_garbage.png',
    date: '2026-04-14',
  },
  {
    id: 2,
    location: 'Main St & 4th Ave',
    description: 'Recycling bin overflow, mostly cardboard boxes scattered along the sidewalk.',
    status: 'In-Progress',
    photo: null,
    date: '2026-04-13',
  },
  {
    id: 3,
    location: 'Downtown Station Square',
    description: 'Litter scattered around the seating area.',
    status: 'Resolved',
    photo: null,
    date: '2026-04-10',
  }
];

function ReportForm({ onSubmit }) {
  const [location, setLocation] = useState('');
  const [description, setDescription] = useState('');
  const [photoUrl, setPhotoUrl] = useState('');

  const handlePhotoUpload = (e) => {
    // In a real app, we'd upload to a server. Here we'll just mock it or read as data URL.
    const file = e.target.files[0];
    if (file) {
      setPhotoUrl(URL.createObjectURL(file));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!location || !description) return;

    onSubmit({
      id: Date.now(),
      location,
      description,
      status: 'Pending',
      photo: photoUrl || null,
      date: new Date().toISOString().split('T')[0],
    });

    setLocation('');
    setDescription('');
    setPhotoUrl('');
  };

  return (
    <form className="report-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label className="form-label">Location</label>
        <input 
          type="text" 
          className="form-control" 
          placeholder="e.g. 123 Main St, Central Park" 
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          required
        />
      </div>

      <div className="form-group">
        <label className="form-label">Description</label>
        <textarea 
          className="form-control" 
          placeholder="Describe the waste issue..." 
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />
      </div>

      <div className="form-group">
        <label className="form-label">Upload Photo</label>
        <div className="photo-upload">
          {photoUrl ? (
            <img src={photoUrl} alt="Preview" className="photo-preview" />
          ) : (
            <>
              <div className="photo-upload-icon">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                  <circle cx="8.5" cy="8.5" r="1.5"></circle>
                  <polyline points="21 15 16 10 5 21"></polyline>
                </svg>
              </div>
              <p>Tap to upload a photo</p>
            </>
          )}
          <input type="file" accept="image/*" onChange={handlePhotoUpload} />
        </div>
      </div>

      <button type="submit" className="btn-primary">
        Submit Report
      </button>
    </form>
  );
}

function Dashboard({ issues }) {
  const [filter, setFilter] = useState('All');

  const filters = ['All', 'Pending', 'In-Progress', 'Resolved'];

  const filteredIssues = filter === 'All' 
    ? issues 
    : issues.filter(issue => issue.status === filter);

  const getStatusClass = (status) => {
    if (status === 'Pending') return 'status-pending';
    if (status === 'In-Progress') return 'status-in-progress';
    return 'status-resolved';
  };

  return (
    <div className="dashboard">
      <div className="status-filters">
        {filters.map(f => (
          <button 
            key={f}
            className={`filter-badge ${filter === f ? 'active' : ''}`}
            onClick={() => setFilter(f)}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="issues-list">
        {filteredIssues.map((issue, index) => (
          <div className="issue-card" key={issue.id} style={{ animationDelay: `${index * 0.1}s` }}>
            <div className="issue-header">
              <div className="issue-location">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                  <circle cx="12" cy="10" r="3"></circle>
                </svg>
                {issue.location}
              </div>
              <span className={`issue-status ${getStatusClass(issue.status)}`}>
                {issue.status}
              </span>
            </div>
            <div className="issue-desc">{issue.description}</div>
            {issue.photo && (
              <img src={issue.photo} alt="Issue location" className="issue-image" />
            )}
            <div className="issue-date">{issue.date}</div>
          </div>
        ))}
        {filteredIssues.length === 0 && (
          <p style={{ textAlign: 'center', color: '#7f8c8d', marginTop: '2rem' }}>
            No issues found for this status.
          </p>
        )}
      </div>
    </div>
  );
}

export default function App() {
  const [activeTab, setActiveTab] = useState('report');
  const [issues, setIssues] = useState(initialIssues);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleNewReport = (report) => {
    setIssues([report, ...issues]);
    setShowSuccess(true);
    setTimeout(() => {
      setShowSuccess(false);
      setActiveTab('dashboard');
    }, 2000);
  };

  return (
    <div className="app-container">
      <header className="header">
        <h1>CleanCity</h1>
        <p>Report & track waste issues in your area.</p>
      </header>

      <div className="nav-tabs">
        <button 
          className={`nav-tab ${activeTab === 'report' ? 'active' : ''}`}
          onClick={() => setActiveTab('report')}
        >
          Report Issue
        </button>
        <button 
          className={`nav-tab ${activeTab === 'dashboard' ? 'active' : ''}`}
          onClick={() => setActiveTab('dashboard')}
        >
          Dashboard ({issues.length})
        </button>
      </div>

      <main className="content-area">
        {showSuccess && activeTab === 'report' && (
          <div className="success-message">
            Thank you! Your report has been submitted successfully.
          </div>
        )}
        
        {activeTab === 'report' ? (
          <ReportForm onSubmit={handleNewReport} />
        ) : (
          <Dashboard issues={issues} />
        )}
      </main>
    </div>
  );
}
