import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Briefcase, Users, LogOut, Plus, Copy, Check, ExternalLink, ChevronDown, ChevronUp, AlertCircle, FileText } from 'lucide-react';

const CompanyDashboard = () => {
    const [activeTab, setActiveTab] = useState('jds'); // 'jds' or 'candidates'
    const [jobs, setJobs] = useState([]);
    const [candidates, setCandidates] = useState([]);
    
    // Form State
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [requiredSkills, setRequiredSkills] = useState('');
    
    // Status State
    const [loading, setLoading] = useState(false);
    const [copiedId, setCopiedId] = useState(null);
    const [selectedJobFilter, setSelectedJobFilter] = useState('all');
    const [expandedCandidateId, setExpandedCandidateId] = useState(null);

    const navigate = useNavigate();
    
    const companyName = localStorage.getItem('companyName') || 'Enterprise Employer';
    const token = localStorage.getItem('companyToken');

    useEffect(() => {
        if (!token) {
            navigate('/business/login');
            return;
        }
        fetchJobs();
        fetchCandidates();
    }, [token]);

    const fetchJobs = async () => {
        try {
            const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5001';
            const res = await fetch(`${API_URL}/api/companies/jobs`, {
                headers: { 'Authorization': `Bearer ${token}` }
            });
            const data = await res.json();
            if (res.ok) setJobs(data);
        } catch (err) {
            console.error('Fetch JDs failed', err);
        }
    };

    const fetchCandidates = async () => {
        try {
            const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5001';
            const res = await fetch(`${API_URL}/api/companies/candidates`, {
                headers: { 'Authorization': `Bearer ${token}` }
            });
            const data = await res.json();
            if (res.ok) setCandidates(data);
        } catch (err) {
            console.error('Fetch candidates failed', err);
        }
    };

    const handleCreateJob = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5001';
            const res = await fetch(`${API_URL}/api/companies/jobs`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({ title, description, requiredSkills })
            });

            const data = await res.json();
            if (res.ok) {
                alert('Job Description added and screening pipeline initialized!');
                setTitle('');
                setDescription('');
                setRequiredSkills('');
                fetchJobs();
            } else {
                alert(data.message || 'Failed to save Job Description');
            }
        } catch (err) {
            alert('Error creating job');
        } finally {
            setLoading(false);
        }
    };

    const handleCopyLink = (urlId) => {
        const fullUrl = `${window.location.origin}/screen/${urlId}`;
        navigator.clipboard.writeText(fullUrl);
        setCopiedId(urlId);
        setTimeout(() => setCopiedId(null), 2000);
    };

    const handleLogout = () => {
        localStorage.removeItem('companyToken');
        localStorage.removeItem('companyName');
        localStorage.removeItem('companyUsername');
        localStorage.removeItem('companyEmail');
        navigate('/business/login');
    };

    // Filter Candidates by selected job
    const filteredCandidates = selectedJobFilter === 'all'
        ? candidates
        : candidates.filter(c => c.job?._id === selectedJobFilter);

    return (
        <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: '#fcfaf7', fontFamily: "'Inter', sans-serif" }}>
            {/* Header / Navbar */}
            <header style={{
                background: '#fff',
                borderBottom: '1px solid #e0d9cf',
                padding: '16px 40px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                position: 'sticky',
                top: 0,
                zIndex: 100
            }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div style={{ background: '#bf4624', color: '#fff', padding: '8px', borderRadius: '10px' }}>
                        <Briefcase className="w-5 h-5" />
                    </div>
                    <span style={{ fontSize: '1.25rem', fontWeight: 800, color: '#bf4624' }}>Playtree Enterprise</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
                    <span style={{ fontWeight: 600, color: '#1e1e10', fontSize: '0.95rem' }}>{companyName}</span>
                    <button
                        onClick={handleLogout}
                        style={{
                            border: '1px solid #e0d9cf',
                            background: '#fff',
                            color: '#6b6a67',
                            padding: '8px 16px',
                            borderRadius: '10px',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px',
                            fontSize: '0.9rem',
                            fontWeight: 600,
                            transition: 'all 0.2s ease'
                        }}
                        onMouseEnter={(e) => { e.currentTarget.style.background = '#fef2f2'; e.currentTarget.style.color = '#b91c1c'; }}
                        onMouseLeave={(e) => { e.currentTarget.style.background = '#fff'; e.currentTarget.style.color = '#6b6a67'; }}
                    >
                        <LogOut className="w-4 h-4" /> Sign Out
                    </button>
                </div>
            </header>

            {/* Main Area */}
            <div style={{ flex: 1, padding: '40px', display: 'flex', gap: '40px', maxWidth: '1440px', margin: '0 auto', width: '100%', boxSizing: 'border-box' }}>
                
                {/* Sidebar Navigation */}
                <div style={{ width: '280px', display: 'flex', flexDirection: 'column', gap: '8px', flexShrink: 0 }}>
                    <button
                        onClick={() => setActiveTab('jds')}
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '12px',
                            padding: '16px 20px',
                            background: activeTab === 'jds' ? 'rgba(191, 70, 36, 0.08)' : 'transparent',
                            color: activeTab === 'jds' ? '#bf4624' : '#6b6a67',
                            border: 'none',
                            borderRadius: '12px',
                            cursor: 'pointer',
                            fontSize: '0.98rem',
                            fontWeight: 700,
                            textAlign: 'left',
                            width: '100%',
                            transition: 'all 0.2s ease'
                        }}
                    >
                        <Plus className="w-5 h-5" /> Job Descriptions & Links
                    </button>
                    <button
                        onClick={() => setActiveTab('candidates')}
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '12px',
                            padding: '16px 20px',
                            background: activeTab === 'candidates' ? 'rgba(191, 70, 36, 0.08)' : 'transparent',
                            color: activeTab === 'candidates' ? '#bf4624' : '#6b6a67',
                            border: 'none',
                            borderRadius: '12px',
                            cursor: 'pointer',
                            fontSize: '0.98rem',
                            fontWeight: 700,
                            textAlign: 'left',
                            width: '100%',
                            transition: 'all 0.2s ease'
                        }}
                    >
                        <Users className="w-5 h-5" /> View Candidates ({candidates.length})
                    </button>
                </div>

                {/* Dashboard Content Workspace */}
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '32px' }}>
                    
                    {activeTab === 'jds' && (
                        <>
                            {/* Create JD Form */}
                            <div className="glass-card" style={{ background: '#fff', border: '1px solid #e0d9cf', borderRadius: '20px', padding: '32px' }}>
                                <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#1e1e10', margin: '0 0 24px 0', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                    <Plus className="w-5 h-5" style={{ color: '#bf4624' }} /> Add New Job Description & Screening Portal
                                </h3>
                                
                                <form onSubmit={handleCreateJob} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
                                        <div>
                                            <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, color: '#4a4947', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                                                Job Title / Target Role
                                            </label>
                                            <input
                                                type="text"
                                                required
                                                placeholder="e.g. Senior Backend Engineer"
                                                value={title}
                                                onChange={(e) => setTitle(e.target.value)}
                                                style={{ width: '100%', padding: '14px 16px', borderRadius: '12px', border: '1px solid #e0d9cf', background: '#faf8f5', fontSize: '0.95rem', boxSizing: 'border-box', outline: 'none' }}
                                            />
                                        </div>
                                        <div>
                                            <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, color: '#4a4947', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                                                Key Skills Required (Comma-separated)
                                            </label>
                                            <input
                                                type="text"
                                                placeholder="e.g. Node.js, MLOps, AWS, PostgreSQL"
                                                value={requiredSkills}
                                                onChange={(e) => setRequiredSkills(e.target.value)}
                                                style={{ width: '100%', padding: '14px 16px', borderRadius: '12px', border: '1px solid #e0d9cf', background: '#faf8f5', fontSize: '0.95rem', boxSizing: 'border-box', outline: 'none' }}
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, color: '#4a4947', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                                            Full Job Description Details
                                        </label>
                                        <textarea
                                            required
                                            rows={6}
                                            placeholder="Outline the responsibilities, minimum qualifications, and goals for this specific position..."
                                            value={description}
                                            onChange={(e) => setDescription(e.target.value)}
                                            style={{ width: '100%', padding: '16px', borderRadius: '12px', border: '1px solid #e0d9cf', background: '#faf8f5', fontSize: '0.95rem', boxSizing: 'border-box', resize: 'vertical', outline: 'none', fontFamily: 'inherit' }}
                                        />
                                    </div>

                                    <button
                                        type="submit"
                                        disabled={loading}
                                        className="btn-primary"
                                        style={{ alignSelf: 'flex-start', padding: '14px 28px', borderRadius: '12px', border: 'none', cursor: 'pointer', fontWeight: 700, fontSize: '0.95rem' }}
                                    >
                                        {loading ? 'Initializing Pipeline...' : 'Generate Screening Pipeline'}
                                    </button>
                                </form>
                            </div>

                            {/* Active JDs Listing */}
                            <div className="glass-card" style={{ background: '#fff', border: '1px solid #e0d9cf', borderRadius: '20px', padding: '32px' }}>
                                <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#1e1e10', margin: '0 0 24px 0' }}>
                                    Active Job Openings & Custom Careers Links
                                </h3>

                                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                                    {jobs.map((job) => (
                                        <div key={job._id} style={{
                                            border: '1px solid #e0d9cf',
                                            borderRadius: '16px',
                                            padding: '24px',
                                            background: '#fdfcfb',
                                            display: 'flex',
                                            flexDirection: 'column',
                                            gap: '16px'
                                        }}>
                                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                                <div>
                                                    <h4 style={{ margin: '0 0 8px 0', fontSize: '1.15rem', fontWeight: 700, color: '#bf4624' }}>{job.title}</h4>
                                                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                                                        {job.requiredSkills?.map((s, idx) => (
                                                            <span key={idx} style={{ padding: '3px 10px', borderRadius: '6px', background: '#faf8f5', border: '1px solid #e0d9cf', fontSize: '0.78rem', color: '#6b6a67', fontWeight: 600 }}>{s}</span>
                                                        ))}
                                                    </div>
                                                </div>
                                                <div style={{ display: 'flex', gap: '10px' }}>
                                                    <button
                                                        onClick={() => handleCopyLink(job.screeningUrlId)}
                                                        style={{
                                                            padding: '10px 16px',
                                                            borderRadius: '10px',
                                                            border: '1px solid #e0d9cf',
                                                            background: '#fff',
                                                            color: '#bf4624',
                                                            fontWeight: 700,
                                                            fontSize: '0.85rem',
                                                            cursor: 'pointer',
                                                            display: 'flex',
                                                            alignItems: 'center',
                                                            gap: '8px'
                                                        }}
                                                    >
                                                        {copiedId === job.screeningUrlId ? <><Check className="w-4 h-4" /> Copied!</> : <><Copy className="w-4 h-4" /> Copy Screening Link</>}
                                                    </button>
                                                    <a
                                                        href={`/screen/${job.screeningUrlId}`}
                                                        target="_blank"
                                                        rel="noreferrer"
                                                        style={{
                                                            padding: '10px 16px',
                                                            borderRadius: '10px',
                                                            border: '1px solid rgba(191, 70, 36, 0.2)',
                                                            background: 'rgba(191, 70, 36, 0.05)',
                                                            color: '#bf4624',
                                                            fontWeight: 700,
                                                            fontSize: '0.85rem',
                                                            textDecoration: 'none',
                                                            display: 'flex',
                                                            alignItems: 'center',
                                                            gap: '8px'
                                                        }}
                                                    >
                                                        <ExternalLink className="w-4 h-4" /> Preview Portal
                                                    </a>
                                                </div>
                                            </div>
                                            <p style={{ margin: 0, color: '#6b6a67', fontSize: '0.9rem', lineHeight: 1.5, display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                                                {job.description}
                                            </p>
                                        </div>
                                    ))}

                                    {jobs.length === 0 && (
                                        <div style={{ padding: '60px', textAlign: 'center', color: '#9c9b98' }}>
                                            <Plus className="w-12 h-12 mx-auto" style={{ opacity: 0.4, marginBottom: '16px' }} />
                                            <p style={{ margin: 0, fontSize: '0.95rem', fontWeight: 600 }}>No screening portals generated yet.</p>
                                            <p style={{ margin: '4px 0 0 0', fontSize: '0.88rem' }}>Post your first JD above to automate candidate testing.</p>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </>
                    )}

                    {activeTab === 'candidates' && (
                        <div className="glass-card" style={{ background: '#fff', border: '1px solid #e0d9cf', borderRadius: '20px', padding: '32px' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '28px' }}>
                                <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#1e1e10', margin: 0 }}>
                                    Screened Candidate Submissions
                                </h3>
                                
                                {/* Filter by Role */}
                                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                    <span style={{ fontSize: '0.9rem', fontWeight: 600, color: '#6b6a67' }}>Filter Role:</span>
                                    <select
                                        value={selectedJobFilter}
                                        onChange={(e) => setSelectedJobFilter(e.target.value)}
                                        style={{ padding: '8px 16px', borderRadius: '10px', border: '1px solid #e0d9cf', background: '#fdfcfb', fontSize: '0.9rem', outline: 'none' }}
                                    >
                                        <option value="all">All Posted Roles</option>
                                        {jobs.map(j => (
                                            <option key={j._id} value={j._id}>{j.title}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            {/* Candidates Listing */}
                            <div style={{ overflow: 'hidden', border: '1px solid #e0d9cf', borderRadius: '16px' }}>
                                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                                    <thead style={{ background: '#fdfcfb', borderBottom: '1px solid #e0d9cf' }}>
                                        <tr>
                                            <th style={{ padding: '16px 24px', fontSize: '0.82rem', fontWeight: 700, color: '#6b6a67' }}>Candidate</th>
                                            <th style={{ padding: '16px 24px', fontSize: '0.82rem', fontWeight: 700, color: '#6b6a67' }}>Target Role</th>
                                            <th style={{ padding: '16px 24px', fontSize: '0.82rem', fontWeight: 700, color: '#6b6a67' }}>ATS Match</th>
                                            <th style={{ padding: '16px 24px', fontSize: '0.82rem', fontWeight: 700, color: '#6b6a67' }}>MCQ Test</th>
                                            <th style={{ padding: '16px 24px', fontSize: '0.82rem', fontWeight: 700, color: '#6b6a67' }}>Interview</th>
                                            <th style={{ padding: '16px 24px', fontSize: '0.82rem', fontWeight: 700, color: '#6b6a67' }}>Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {filteredCandidates.map((c, idx) => {
                                            const isExpanded = expandedCandidateId === c._id;
                                            return (
                                                <React.Fragment key={c._id || idx}>
                                                    <tr style={{ borderTop: idx > 0 ? '1px solid #f1f5f9' : 'none', background: isExpanded ? '#fdfaf4' : 'transparent' }}>
                                                        <td style={{ padding: '16px 24px' }}>
                                                            <div style={{ fontWeight: 700, color: '#1e1e10' }}>{c.name}</div>
                                                            <div style={{ fontSize: '0.82rem', color: '#6b6a67', marginTop: '2px' }}>{c.email}</div>
                                                        </td>
                                                        <td style={{ padding: '16px 24px', fontWeight: 600, color: '#bf4624' }}>{c.job?.title || '—'}</td>
                                                        <td style={{ padding: '16px 24px', fontWeight: 800, color: '#10b981' }}>
                                                            {c.resume?.atsScore !== undefined ? `${c.resume.atsScore}%` : 'N/A'}
                                                        </td>
                                                        <td style={{ padding: '16px 24px', fontWeight: 800 }}>
                                                            {c.mcqScore !== null ? (
                                                                <span style={{ color: c.mcqScore >= 50 ? '#10b981' : '#ef4444' }}>{c.mcqScore}%</span>
                                                            ) : 'Pending'}
                                                        </td>
                                                        <td style={{ padding: '16px 24px' }}>
                                                            {c.interviewSession ? (
                                                                <span style={{
                                                                    padding: '4px 10px',
                                                                    borderRadius: '20px',
                                                                    fontSize: '0.75rem',
                                                                    fontWeight: 700,
                                                                    background: c.interviewSession.score >= 70 ? '#dcfce7' : c.interviewSession.score >= 50 ? '#fef3c7' : '#fee2e2',
                                                                    color: c.interviewSession.score >= 70 ? '#166534' : c.interviewSession.score >= 50 ? '#d97706' : '#991b1b'
                                                                }}>
                                                                    {c.interviewSession.score}% (Feedback)
                                                                </span>
                                                            ) : 'Pending'}
                                                        </td>
                                                        <td style={{ padding: '16px 24px' }}>
                                                            <button
                                                                onClick={() => setExpandedCandidateId(isExpanded ? null : c._id)}
                                                                style={{
                                                                    border: 'none',
                                                                    background: 'none',
                                                                    cursor: 'pointer',
                                                                    display: 'flex',
                                                                    alignItems: 'center',
                                                                    gap: '4px',
                                                                    color: '#bf4624',
                                                                    fontWeight: 700,
                                                                    fontSize: '0.85rem'
                                                                }}
                                                            >
                                                                {isExpanded ? <><ChevronUp className="w-4 h-4" /> Hide Data</> : <><ChevronDown className="w-4 h-4" /> View Details</>}
                                                            </button>
                                                        </td>
                                                    </tr>
                                                    
                                                    {/* Expanded Feedback Drawer */}
                                                    {isExpanded && (
                                                        <tr>
                                                            <td colSpan="6" style={{ padding: '24px 40px', background: '#fdfaf4', borderTop: '1px solid #e0d9cf' }}>
                                                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '32px' }}>
                                                                    <div>
                                                                        <h4 style={{ fontSize: '0.85rem', fontWeight: 800, textTransform: 'uppercase', color: '#6b6a67', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                                                                            <FileText className="w-4 h-4" /> Resume Extraction Details
                                                                        </h4>
                                                                        {c.resume?.analysis ? (
                                                                            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                                                                                <div style={{ fontSize: '0.9rem', lineHeight: 1.5, color: '#4a4947' }}>
                                                                                    <strong>Recruiter Summary:</strong> {c.resume.analysis.summary || 'No summary generated.'}
                                                                                </div>
                                                                                <div>
                                                                                    <strong>Strong Areas:</strong>
                                                                                    <ul style={{ margin: '4px 0 0 0', paddingLeft: '20px', fontSize: '0.85rem', color: '#4a4947', lineHeight: 1.4 }}>
                                                                                        {c.resume.analysis.strongAreas?.map((s, idx) => <li key={idx}>{s}</li>)}
                                                                                    </ul>
                                                                                </div>
                                                                                <div>
                                                                                    <strong>Detected Skill Gaps:</strong>
                                                                                    <ul style={{ margin: '4px 0 0 0', paddingLeft: '20px', fontSize: '0.85rem', color: '#b91c1c', lineHeight: 1.4 }}>
                                                                                        {c.resume.analysis.priorityGaps?.map((g, idx) => <li key={idx}>{g}</li>)}
                                                                                    </ul>
                                                                                </div>
                                                                            </div>
                                                                        ) : (
                                                                            <span style={{ fontSize: '0.9rem', color: '#9c9b98' }}>No resume analysis stored.</span>
                                                                        )}
                                                                    </div>
                                                                    <div>
                                                                        <h4 style={{ fontSize: '0.85rem', fontWeight: 800, textTransform: 'uppercase', color: '#6b6a67', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                                                                            <Users className="w-4 h-4" /> AI Voice Interview Breakdown
                                                                        </h4>
                                                                        {c.interviewSession?.feedback ? (
                                                                            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                                                                                <div style={{ fontSize: '0.9rem', lineHeight: 1.5, color: '#4a4947' }}>
                                                                                    <strong>Core Strengths:</strong> {c.interviewSession.feedback.strengths?.join(', ') || 'None detailed.'}
                                                                                </div>
                                                                                <div style={{ fontSize: '0.9rem', lineHeight: 1.5, color: '#4a4947' }}>
                                                                                    <strong>Improvement Areas:</strong> {c.interviewSession.feedback.weaknesses?.join(', ') || 'None detailed.'}
                                                                                </div>
                                                                                <div style={{ fontSize: '0.9rem', lineHeight: 1.5, color: '#4a4947' }}>
                                                                                    <strong>Verdict:</strong> {c.interviewSession.feedback.overallComments || 'No overall comments.'}
                                                                                </div>
                                                                            </div>
                                                                        ) : (
                                                                            <span style={{ fontSize: '0.9rem', color: '#9c9b98' }}>No voice interview feedback compiled yet.</span>
                                                                        )}
                                                                    </div>
                                                                </div>
                                                            </td>
                                                        </tr>
                                                    )}
                                                </React.Fragment>
                                            );
                                        })}

                                        {filteredCandidates.length === 0 && (
                                            <tr>
                                                <td colSpan="6" style={{ padding: '60px', textAlign: 'center', color: '#9c9b98' }}>
                                                    <Users className="w-12 h-12 mx-auto" style={{ opacity: 0.4, marginBottom: '16px' }} />
                                                    <p style={{ margin: 0, fontSize: '0.95rem', fontWeight: 600 }}>No applicants matched the filter criteria.</p>
                                                    <p style={{ margin: '4px 0 0 0', fontSize: '0.88rem' }}>Distribute your custom screening URL to candidates to see applications here.</p>
                                                </td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default CompanyDashboard;
