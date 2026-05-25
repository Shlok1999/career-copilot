import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Briefcase, Users, LogOut, Plus, Copy, Check, ExternalLink, ChevronDown, ChevronUp, ArrowUp, ArrowDown, ArrowUpDown } from 'lucide-react';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5001';

// Score badge — colour shifts from red → amber → green
const ScoreBadge = ({ score, label }) => {
    if (score === null || score === undefined) {
        return <span style={{ color: '#9c9b98', fontWeight: 600, fontSize: '0.88rem' }}>—</span>;
    }
    const color = score >= 75 ? '#16a34a' : score >= 50 ? '#d97706' : '#dc2626';
    const bg = score >= 75 ? '#dcfce7' : score >= 50 ? '#fef3c7' : '#fee2e2';
    return (
        <div style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center', gap: '2px' }}>
            <span style={{
                background: bg,
                color,
                fontWeight: 800,
                fontSize: '0.95rem',
                padding: '3px 10px',
                borderRadius: '8px',
                letterSpacing: '-0.01em'
            }}>{score}<span style={{ fontSize: '0.7rem', fontWeight: 600 }}>%</span></span>
            {label && <span style={{ fontSize: '0.68rem', color: '#9c9b98', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.04em' }}>{label}</span>}
        </div>
    );
};

// Mini horizontal score bar
const ScoreBar = ({ label, value, color }) => (
    <div style={{ marginBottom: '10px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
            <span style={{ fontSize: '0.82rem', fontWeight: 700, color: '#4a4947' }}>{label}</span>
            <span style={{ fontSize: '0.82rem', fontWeight: 800, color: color || '#bf4624' }}>{value !== null && value !== undefined ? `${value}%` : '—'}</span>
        </div>
        <div style={{ height: '6px', background: '#f1ede8', borderRadius: '4px', overflow: 'hidden' }}>
            <div style={{ height: '100%', width: `${value || 0}%`, background: color || '#bf4624', borderRadius: '4px', transition: 'width 0.6s ease' }} />
        </div>
    </div>
);

const CompanyDashboard = () => {
    const [activeTab, setActiveTab] = useState('jds');
    const [jobs, setJobs] = useState([]);
    const [candidates, setCandidates] = useState([]);

    // Form State
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [requiredSkills, setRequiredSkills] = useState('');

    // UI State
    const [loading, setLoading] = useState(false);
    const [copiedId, setCopiedId] = useState(null);
    const [selectedJobFilter, setSelectedJobFilter] = useState('all');
    const [expandedId, setExpandedId] = useState(null);
    const [sortConfig, setSortConfig] = useState({ key: null, direction: 'desc' });

    const handleSort = (key) => {
        setSortConfig((prev) => {
            if (prev.key !== key) {
                return { key, direction: 'desc' };
            }
            if (prev.direction === 'desc') {
                return { key, direction: 'asc' };
            }
            return { key: null, direction: 'desc' };
        });
    };

    const navigate = useNavigate();
    const companyName = localStorage.getItem('companyName') || 'Enterprise Employer';
    const token = localStorage.getItem('companyToken');

    useEffect(() => {
        if (!token) { navigate('/business/login'); return; }
        fetchJobs();
        fetchCandidates();
    }, [token]);

    const fetchJobs = async () => {
        try {
            const res = await fetch(`${API_URL}/api/companies/jobs`, {
                headers: { 'Authorization': `Bearer ${token}` }
            });
            const data = await res.json();
            if (res.ok) setJobs(data);
        } catch (err) {
            console.error('Fetch jobs failed:', err);
        }
    };

    const fetchCandidates = async () => {
        try {
            const res = await fetch(`${API_URL}/api/companies/candidates`, {
                headers: { 'Authorization': `Bearer ${token}` }
            });
            const data = await res.json();
            if (res.ok) setCandidates(data);
        } catch (err) {
            console.error('Fetch candidates failed:', err);
        }
    };

    const handleCreateJob = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const res = await fetch(`${API_URL}/api/companies/jobs`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
                body: JSON.stringify({ title, description, requiredSkills })
            });
            const data = await res.json();
            if (res.ok) {
                alert('Screening pipeline created!');
                setTitle(''); setDescription(''); setRequiredSkills('');
                fetchJobs();
            } else {
                alert(data.message || 'Failed to create job');
            }
        } catch (err) {
            alert('Network error creating job');
        } finally {
            setLoading(false);
        }
    };

    const handleCopyLink = (urlId) => {
        const fullUrl = `${window.location.origin}/careers/${urlId}`;
        navigator.clipboard.writeText(fullUrl);
        setCopiedId(urlId);
        setTimeout(() => setCopiedId(null), 2000);
    };

    const handleLogout = () => {
        ['companyToken', 'companyName', 'companyUsername', 'companyEmail'].forEach(k => localStorage.removeItem(k));
        navigate('/business/login');
    };

    // Filter by job title
    const filteredCandidates = selectedJobFilter === 'all'
        ? candidates
        : candidates.filter(c => c.jobTitle === selectedJobFilter || c.job?.title === selectedJobFilter);

    // Sort candidates (optimised)
    const sortedCandidates = useMemo(() => {
        const list = [...filteredCandidates];
        if (!sortConfig.key) return list;

        const getValue = (c, key) => {
            switch (key) {
                case 'overall':
                    return c.atsScore;
                case 'skill':
                    return c.analysisData?.skillScore;
                case 'experience':
                    return c.analysisData?.experienceScore;
                case 'projects':
                    return c.analysisData?.projectScore;
                case 'confidence':
                    return c.analysisData?.confidenceScore;
                case 'status':
                    return c.isShortlisted ? 1 : 0;
                default:
                    return null;
            }
        };

        list.sort((a, b) => {
            const valA = getValue(a, sortConfig.key);
            const valB = getValue(b, sortConfig.key);

            const isNullA = valA === null || valA === undefined;
            const isNullB = valB === null || valB === undefined;

            if (isNullA && isNullB) return 0;
            if (isNullA) return 1; // Put nulls at the end
            if (isNullB) return -1; // Put nulls at the end

            if (valA < valB) {
                return sortConfig.direction === 'asc' ? -1 : 1;
            }
            if (valA > valB) {
                return sortConfig.direction === 'asc' ? 1 : -1;
            }
            return 0;
        });

        return list;
    }, [filteredCandidates, sortConfig]);

    const navBtn = (tab, label, Icon) => (
        <button onClick={() => setActiveTab(tab)} style={{
            display: 'flex', alignItems: 'center', gap: '12px',
            padding: '16px 20px', width: '100%', border: 'none', borderRadius: '12px', cursor: 'pointer',
            fontSize: '0.98rem', fontWeight: 700, textAlign: 'left', transition: 'all 0.2s',
            background: activeTab === tab ? 'rgba(191,70,36,0.09)' : 'transparent',
            color: activeTab === tab ? '#bf4624' : '#6b6a67'
        }}>
            <Icon size={20} /> {label}
        </button>
    );

    return (
        <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: '#fcfaf7', fontFamily: "'Inter', sans-serif" }}>
            <style>
                {`
                .dashboard-header {
                    padding: 16px 20px !important;
                }
                .dashboard-container {
                    flex-direction: column !important;
                    padding: 20px !important;
                    gap: 20px !important;
                }
                .sidebar {
                    width: 100% !important;
                    flex-direction: row !important;
                    overflow-x: auto;
                    padding-bottom: 8px;
                }
                .sidebar button {
                    white-space: nowrap;
                    width: auto !important;
                    flex-shrink: 0;
                }
                .jd-grid {
                    grid-template-columns: 1fr !important;
                }
                .drawer-grid {
                    grid-template-columns: 1fr !important;
                }
                @media (min-width: 768px) {
                    .drawer-grid { grid-template-columns: 1fr 1fr !important; }
                    .dashboard-header { padding: 16px 40px !important; }
                }
                @media (min-width: 1024px) {
                    .dashboard-container { flex-direction: row !important; padding: 40px !important; gap: 40px !important; }
                    .sidebar { width: 260px !important; flex-direction: column !important; overflow-x: visible; }
                    .sidebar button { width: 100% !important; }
                    .jd-grid { grid-template-columns: 1fr 1fr !important; }
                    .drawer-grid { grid-template-columns: 1fr 1fr 1fr !important; }
                }
                `}
            </style>

            {/* Header */}
            <header className="dashboard-header" style={{ background: '#fff', borderBottom: '1px solid #e0d9cf', display: 'flex', justifyContent: 'space-between', alignItems: 'center', position: 'sticky', top: 0, zIndex: 100 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div style={{ background: '#bf4624', color: '#fff', padding: '8px', borderRadius: '10px' }}>
                        <Briefcase size={20} />
                    </div>
                    <span style={{ fontSize: '1.25rem', fontWeight: 800, color: '#bf4624' }}>SlashCareers Enterprise</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                    <span style={{ fontWeight: 600, color: '#1e1e10', fontSize: '0.95rem' }}>{companyName}</span>
                    <button onClick={handleLogout} style={{ border: '1px solid #e0d9cf', background: '#fff', color: '#6b6a67', padding: '8px 16px', borderRadius: '10px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.9rem', fontWeight: 600 }}>
                        <LogOut size={16} /> Sign Out
                    </button>
                </div>
            </header>

            <div className="dashboard-container" style={{ flex: 1, display: 'flex', maxWidth: '1440px', margin: '0 auto', width: '100%', boxSizing: 'border-box' }}>

                {/* Sidebar */}
                <div className="sidebar" style={{ flexShrink: 0, display: 'flex', gap: '8px' }}>
                    {navBtn('jds', 'Job Descriptions & Links', Plus)}
                    {navBtn('candidates', `Screened Candidates (${candidates.length})`, Users)}
                </div>

                {/* Content */}
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '28px' }}>

                    {/* ── JOB DESCRIPTIONS TAB ── */}
                    {activeTab === 'jds' && (
                        <>
                            {/* Create JD */}
                            <div style={{ background: '#fff', border: '1px solid #e0d9cf', borderRadius: '20px', padding: '32px' }}>
                                <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#1e1e10', margin: '0 0 24px 0', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                    <Plus size={20} style={{ color: '#bf4624' }} /> Add New Job Description & Screening Portal
                                </h3>
                                <form onSubmit={handleCreateJob} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                                    <div className="jd-grid" style={{ display: 'grid', gap: '20px' }}>
                                        <div>
                                            <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: '#4a4947', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Job Title / Target Role</label>
                                            <input type="text" required placeholder="e.g. Senior Backend Engineer" value={title} onChange={e => setTitle(e.target.value)}
                                                style={{ width: '100%', padding: '13px 16px', borderRadius: '12px', border: '1.5px solid #e0d9cf', background: '#faf8f5', fontSize: '0.95rem', boxSizing: 'border-box', outline: 'none' }} />
                                        </div>
                                        <div>
                                            <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: '#4a4947', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Key Skills (Comma-separated)</label>
                                            <input type="text" placeholder="e.g. Node.js, AWS, PostgreSQL" value={requiredSkills} onChange={e => setRequiredSkills(e.target.value)}
                                                style={{ width: '100%', padding: '13px 16px', borderRadius: '12px', border: '1.5px solid #e0d9cf', background: '#faf8f5', fontSize: '0.95rem', boxSizing: 'border-box', outline: 'none' }} />
                                        </div>
                                    </div>
                                    <div>
                                        <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: '#4a4947', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Full Job Description</label>
                                        <textarea required rows={5} placeholder="Outline responsibilities, qualifications, and goals..." value={description} onChange={e => setDescription(e.target.value)}
                                            style={{ width: '100%', padding: '14px 16px', borderRadius: '12px', border: '1.5px solid #e0d9cf', background: '#faf8f5', fontSize: '0.95rem', boxSizing: 'border-box', resize: 'vertical', outline: 'none', fontFamily: 'inherit' }} />
                                    </div>
                                    <button type="submit" disabled={loading}
                                        style={{ alignSelf: 'flex-start', padding: '14px 28px', borderRadius: '12px', border: 'none', cursor: loading ? 'not-allowed' : 'pointer', fontWeight: 700, fontSize: '0.95rem', background: loading ? '#d4a898' : '#bf4624', color: '#fff', boxShadow: '0 4px 12px rgba(191,70,36,0.2)' }}>
                                        {loading ? 'Initializing...' : 'Generate Screening Pipeline'}
                                    </button>
                                </form>
                            </div>

                            {/* Active JDs */}
                            <div style={{ background: '#fff', border: '1px solid #e0d9cf', borderRadius: '20px', padding: '32px' }}>
                                <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#1e1e10', margin: '0 0 24px 0' }}>Active Job Openings & Screening Links</h3>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                                    {jobs.map(job => (
                                        <div key={job._id} style={{ border: '1px solid #e0d9cf', borderRadius: '16px', padding: '24px', background: '#fdfcfb' }}>
                                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                                                <div>
                                                    <h4 style={{ margin: '0 0 8px 0', fontSize: '1.1rem', fontWeight: 700, color: '#bf4624' }}>{job.title}</h4>
                                                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                                                        {job.requiredSkills?.map((s, i) => (
                                                            <span key={i} style={{ padding: '3px 9px', borderRadius: '6px', background: '#faf8f5', border: '1px solid #e0d9cf', fontSize: '0.75rem', color: '#6b6a67', fontWeight: 600 }}>{s}</span>
                                                        ))}
                                                    </div>
                                                </div>
                                                <div style={{ display: 'flex', gap: '10px', flexShrink: 0 }}>
                                                    <button onClick={() => handleCopyLink(job.screeningUrlId)}
                                                        style={{ padding: '9px 14px', borderRadius: '10px', border: '1px solid #e0d9cf', background: '#fff', color: '#bf4624', fontWeight: 700, fontSize: '0.82rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}>
                                                        {copiedId === job.screeningUrlId ? <><Check size={14} /> Copied!</> : <><Copy size={14} /> Copy Link</>}
                                                    </button>
                                                    <a href={`/careers/${job.screeningUrlId}`} target="_blank" rel="noreferrer"
                                                        style={{ padding: '9px 14px', borderRadius: '10px', border: '1px solid rgba(191,70,36,0.2)', background: 'rgba(191,70,36,0.05)', color: '#bf4624', fontWeight: 700, fontSize: '0.82rem', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '6px' }}>
                                                        <ExternalLink size={14} /> Preview
                                                    </a>
                                                </div>
                                            </div>
                                            <p style={{ margin: 0, color: '#6b6a67', fontSize: '0.88rem', lineHeight: 1.55, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                                                {job.description}
                                            </p>
                                        </div>
                                    ))}
                                    {jobs.length === 0 && (
                                        <div style={{ padding: '60px', textAlign: 'center', color: '#9c9b98' }}>
                                            <Plus size={48} style={{ opacity: 0.3, marginBottom: '16px', display: 'block', margin: '0 auto 16px auto' }} />
                                            <p style={{ margin: 0, fontSize: '0.95rem', fontWeight: 600 }}>No screening portals yet.</p>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </>
                    )}

                    {/* ── CANDIDATES TAB ── */}
                    {activeTab === 'candidates' && (
                        <div style={{ background: '#fff', border: '1px solid #e0d9cf', borderRadius: '20px', padding: '32px' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '28px' }}>
                                <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#1e1e10', margin: 0 }}>
                                    Screened Candidate Submissions
                                </h3>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                    <span style={{ fontSize: '0.88rem', fontWeight: 600, color: '#6b6a67' }}>Filter:</span>
                                    <select value={selectedJobFilter} onChange={e => setSelectedJobFilter(e.target.value)}
                                        style={{ padding: '8px 14px', borderRadius: '10px', border: '1.5px solid #e0d9cf', background: '#fdfcfb', fontSize: '0.88rem', outline: 'none', cursor: 'pointer' }}>
                                        <option value="all">All Roles</option>
                                        {[...new Set(candidates.map(c => c.jobTitle))].filter(Boolean).map(t => (
                                            <option key={t} value={t}>{t}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            <div style={{ overflowX: 'auto', border: '1px solid #e0d9cf', borderRadius: '16px' }}>
                                <table style={{ width: '100%', minWidth: '1100px', borderCollapse: 'collapse', textAlign: 'left' }}>
                                    <thead style={{ background: '#fdfcfb', borderBottom: '2px solid #e0d9cf' }}>
                                        <tr>
                                            {['Candidate', 'Applied Role', 'Overall', 'Skill', 'Experience', 'Projects', 'Confidence', 'Status', 'Actions'].map(h => {
                                                const sortKeyMap = {
                                                    'Overall': 'overall',
                                                    'Skill': 'skill',
                                                    'Experience': 'experience',
                                                    'Projects': 'projects',
                                                    'Confidence': 'confidence',
                                                    'Status': 'status'
                                                };
                                                const sortKey = sortKeyMap[h];
                                                const isSortable = !!sortKey;
                                                const isSorted = sortConfig.key === sortKey;
                                                
                                                return (
                                                    <th 
                                                        key={h} 
                                                        onClick={() => isSortable && handleSort(sortKey)}
                                                        style={{ 
                                                            padding: '12px 12px', 
                                                            fontSize: '0.72rem', 
                                                            fontWeight: 700, 
                                                            color: isSorted ? '#bf4624' : '#6b6a67', 
                                                            textTransform: 'uppercase', 
                                                            letterSpacing: '0.04em', 
                                                            whiteSpace: 'nowrap',
                                                            cursor: isSortable ? 'pointer' : 'default',
                                                            userSelect: 'none',
                                                            transition: 'color 0.2s ease'
                                                        }}
                                                    >
                                                        <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                                                            {h}
                                                            {isSortable && (
                                                                <span style={{ display: 'inline-flex', alignItems: 'center', color: isSorted ? '#bf4624' : '#9c9b98' }}>
                                                                    {isSorted ? (
                                                                        sortConfig.direction === 'desc' ? <ArrowDown size={12} /> : <ArrowUp size={12} />
                                                                    ) : (
                                                                        <ArrowUpDown size={12} style={{ opacity: 0.4 }} />
                                                                    )}
                                                                </span>
                                                            )}
                                                        </div>
                                                    </th>
                                                );
                                            })}
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {sortedCandidates.map((c, idx) => {
                                            const a = c.analysisData || {};
                                            const isExp = expandedId === c._id;
                                            const shortlisted = c.isShortlisted;
                                            return (
                                                <React.Fragment key={c._id || idx}>
                                                    <tr style={{ borderTop: idx > 0 ? '1px solid #f1ede8' : 'none', background: isExp ? '#fdfaf4' : 'transparent', transition: 'background 0.2s' }}>
                                                        {/* Candidate */}
                                                        <td style={{ padding: '12px 12px', minWidth: '160px' }}>
                                                            <div style={{ fontWeight: 700, color: '#1e1e10', fontSize: '0.85rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: '160px' }}>{c.candidateName}</div>
                                                            <div style={{ fontSize: '0.74rem', color: '#9c9b98', marginTop: '2px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: '160px' }}>{c.candidateEmail}</div>
                                                        </td>
                                                        {/* Role */}
                                                        <td style={{ padding: '12px 12px', fontWeight: 600, color: '#bf4624', fontSize: '0.84rem', whiteSpace: 'nowrap', maxWidth: '140px', overflow: 'hidden', textOverflow: 'ellipsis' }}>{c.jobTitle || '—'}</td>
                                                        {/* Overall ATS */}
                                                        <td style={{ padding: '12px 12px' }}><ScoreBadge score={c.atsScore} /></td>
                                                        {/* Skill Score */}
                                                        <td style={{ padding: '12px 12px' }}><ScoreBadge score={a.skillScore} /></td>
                                                        {/* Experience Score */}
                                                        <td style={{ padding: '12px 12px' }}><ScoreBadge score={a.experienceScore} /></td>
                                                        {/* Project Score */}
                                                        <td style={{ padding: '12px 12px' }}><ScoreBadge score={a.projectScore} /></td>
                                                        {/* Confidence */}
                                                        <td style={{ padding: '12px 12px' }}><ScoreBadge score={a.confidenceScore} /></td>
                                                        {/* Status badge */}
                                                        <td style={{ padding: '12px 12px' }}>
                                                            <span style={{
                                                                padding: '4px 9px', borderRadius: '20px', fontSize: '0.7rem', fontWeight: 700, whiteSpace: 'nowrap',
                                                                background: shortlisted ? '#dcfce7' : '#f1f5f9',
                                                                color: shortlisted ? '#15803d' : '#64748b'
                                                            }}>
                                                                {shortlisted ? '✓ Shortlisted' : 'Screened'}
                                                            </span>
                                                        </td>
                                                        {/* Actions */}
                                                        <td style={{ padding: '12px 12px' }}>
                                                            <button onClick={() => setExpandedId(isExp ? null : c._id)}
                                                                style={{ border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px', color: '#bf4624', fontWeight: 700, fontSize: '0.78rem', padding: '6px 10px', borderRadius: '8px', background: isExp ? 'rgba(191,70,36,0.08)' : '#faf8f5', whiteSpace: 'nowrap', transition: 'background 0.2s' }}>
                                                                {isExp ? <><ChevronUp size={13} /> Close</> : <><ChevronDown size={13} /> Details</>}
                                                            </button>
                                                        </td>
                                                    </tr>

                                                    {/* ── DETAIL DRAWER ── */}
                                                    {isExp && (
                                                        <tr>
                                                            <td colSpan="9" style={{ padding: 0, background: '#fdfaf4', borderTop: '1px solid #e0d9cf' }}>
                                                                <div style={{ padding: '28px 32px' }}>
                                                                    <div className="drawer-grid" style={{ display: 'grid', gap: '28px' }}>

                                                                        {/* Score Breakdown */}
                                                                        <div>
                                                                            <h4 style={{ fontSize: '0.8rem', fontWeight: 800, textTransform: 'uppercase', color: '#6b6a67', marginBottom: '16px', letterSpacing: '0.06em' }}>Score Breakdown</h4>
                                                                            <ScoreBar label="Overall ATS Match" value={c.atsScore} color={c.atsScore >= 75 ? '#16a34a' : c.atsScore >= 50 ? '#d97706' : '#dc2626'} />
                                                                            <ScoreBar label="Skill Score" value={a.skillScore} color="#3b82f6" />
                                                                            <ScoreBar label="Experience Score" value={a.experienceScore} color="#8b5cf6" />
                                                                            <ScoreBar label="Project Score" value={a.projectScore} color="#f59e0b" />
                                                                            <ScoreBar label="Confidence Score" value={a.confidenceScore} color="#06b6d4" />
                                                                        </div>

                                                                        {/* AI Summary + Strengths/Gaps */}
                                                                        <div>
                                                                            <h4 style={{ fontSize: '0.8rem', fontWeight: 800, textTransform: 'uppercase', color: '#6b6a67', marginBottom: '16px', letterSpacing: '0.06em' }}>Recruiter Summary</h4>
                                                                            <p style={{ margin: '0 0 16px 0', fontSize: '0.88rem', color: '#4a4947', lineHeight: 1.65 }}>
                                                                                {a.summary || 'No summary generated.'}
                                                                            </p>
                                                                            {a.strongAreas?.length > 0 && (
                                                                                <>
                                                                                    <p style={{ margin: '0 0 6px 0', fontSize: '0.78rem', fontWeight: 700, color: '#15803d', textTransform: 'uppercase', letterSpacing: '0.05em' }}>✓ Strong Areas</p>
                                                                                    <ul style={{ margin: '0 0 14px 0', paddingLeft: '16px' }}>
                                                                                        {a.strongAreas.map((s, i) => <li key={i} style={{ fontSize: '0.85rem', color: '#166534', marginBottom: '3px' }}>{s}</li>)}
                                                                                    </ul>
                                                                                </>
                                                                            )}
                                                                            {a.priorityGaps?.length > 0 && (
                                                                                <>
                                                                                    <p style={{ margin: '0 0 6px 0', fontSize: '0.78rem', fontWeight: 700, color: '#b91c1c', textTransform: 'uppercase', letterSpacing: '0.05em' }}>✗ Skill Gaps</p>
                                                                                    <ul style={{ margin: 0, paddingLeft: '16px' }}>
                                                                                        {a.priorityGaps.map((g, i) => <li key={i} style={{ fontSize: '0.85rem', color: '#991b1b', marginBottom: '3px' }}>{g}</li>)}
                                                                                    </ul>
                                                                                </>
                                                                            )}
                                                                        </div>

                                                                        {/* Skill Comparison */}
                                                                        <div>
                                                                            <h4 style={{ fontSize: '0.8rem', fontWeight: 800, textTransform: 'uppercase', color: '#6b6a67', marginBottom: '16px', letterSpacing: '0.06em' }}>Skill-by-Skill Match</h4>
                                                                            <div style={{ display: 'flex', flexDirection: 'column', gap: '7px' }}>
                                                                                {a.skillComparison?.map((sk, i) => (
                                                                                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                                                                        <span style={{
                                                                                            width: '18px', height: '18px', borderRadius: '50%', flexShrink: 0,
                                                                                            background: sk.present ? '#dcfce7' : '#fee2e2',
                                                                                            color: sk.present ? '#15803d' : '#991b1b',
                                                                                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                                                                                            fontSize: '0.7rem', fontWeight: 800
                                                                                        }}>{sk.present ? '✓' : '✗'}</span>
                                                                                        <span style={{ fontSize: '0.84rem', color: sk.present ? '#166534' : '#6b6a67', fontWeight: sk.present ? 700 : 400 }}>{sk.skill}</span>
                                                                                    </div>
                                                                                ))}
                                                                                {!a.skillComparison?.length && <span style={{ fontSize: '0.85rem', color: '#9c9b98' }}>No skill comparison available.</span>}
                                                                            </div>
                                                                        </div>

                                                                    </div>
                                                                </div>
                                                            </td>
                                                        </tr>
                                                    )}
                                                </React.Fragment>
                                            );
                                        })}

                                        {sortedCandidates.length === 0 && (
                                            <tr>
                                                <td colSpan="9" style={{ padding: '60px', textAlign: 'center', color: '#9c9b98' }}>
                                                    <Users size={48} style={{ opacity: 0.25, marginBottom: '16px', display: 'block', margin: '0 auto 16px auto' }} />
                                                    <p style={{ margin: 0, fontSize: '0.95rem', fontWeight: 600 }}>No applications yet for this filter.</p>
                                                    <p style={{ margin: '4px 0 0 0', fontSize: '0.85rem' }}>Share your screening link with candidates to start receiving applications.</p>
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
