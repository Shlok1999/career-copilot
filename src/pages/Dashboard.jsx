import React, { useState, useEffect } from 'react';
import { LayoutDashboard, FileText, Map, Award, Settings, LogOut, UploadCloud, CheckCircle, AlertTriangle, ChevronRight, XCircle, Search, Loader2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import logoUrl from '../assets/logo_playtree.png';

const OverviewDashboardView = ({ isPro }) => {
  const [resumes, setResumes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedReport, setSelectedReport] = useState(null);

  useEffect(() => {
    const fetchResumes = async () => {
      try {
        const token = localStorage.getItem('token');
        const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5001';
        const res = await fetch(`${API_URL}/api/resume`, {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        const data = await res.json();
        if (res.ok) setResumes(data);
      } catch (err) {
        console.error("Failed to fetch resumes:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchResumes();
  }, []);

  if (loading) {
    return <div style={{ padding: '40px', textAlign: 'center', color: 'var(--text-secondary)' }}>Loading your tracks...</div>;
  }

  return (
    <div>
      <h2 style={{ fontSize: '1.5rem', marginBottom: '24px' }}>Your Career Tracks</h2>

      {resumes.length === 0 ? (
        <div className="glass-card" style={{ padding: '40px', background: '#fff', textAlign: 'center', borderRadius: '16px' }}>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '16px', fontSize: '1.1rem' }}>You haven't created any tracks yet.</p>
          <p style={{ color: 'var(--text-primary)' }}>Go to <strong>My Resumes</strong> to upload your first resume and start a track!</p>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '24px' }}>
          {resumes.map(resume => (
            <div key={resume._id} className="glass-card" style={{ padding: '24px', background: '#fff', borderRadius: '16px', display: 'flex', flexDirection: 'column', border: '1px solid var(--card-border)' }}>
              <div style={{ marginBottom: '16px' }}>
                <h3 style={{ fontSize: '1.25rem', marginBottom: '4px', color: 'var(--text-primary)' }}>{resume.targetRole} Track</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
                  Analyzed on {new Date(resume.createdAt).toLocaleDateString()}
                </p>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '32px', background: '#f8fafc', padding: '16px', borderRadius: '12px' }}>
                <div style={{ fontSize: '2.5rem', fontWeight: 800, color: resume.atsScore >= 75 ? '#10b981' : resume.atsScore >= 50 ? '#f59e0b' : '#ef4444', lineHeight: 1 }}>
                  {resume.atsScore}
                </div>
                <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.3 }}>ATS Match<br />Score</div>
              </div>

              <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <button
                  onClick={() => setSelectedReport(resume)}
                  style={{ width: '100%', padding: '12px', borderRadius: '8px', background: '#f1f5f9', border: 'none', fontWeight: 600, color: 'var(--text-primary)', cursor: 'pointer', transition: 'background 0.2s' }}
                >
                  View Your Report
                </button>
                <button
                  disabled={!isPro}
                  title={!isPro ? "We will bring your journey to you soon!" : ""}
                  className="btn-primary"
                  style={{ width: '100%', padding: '12px', borderRadius: '8px', fontWeight: 600, border: 'none', cursor: isPro ? 'pointer' : 'not-allowed', opacity: isPro ? 1 : 0.6 }}
                >
                  Start Your Journey
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {selectedReport && (
        <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', background: 'rgba(0,0,0,0.5)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px', backdropFilter: 'blur(5px)' }}>
          <div className="glass-card" style={{ background: '#fff', width: '100%', maxWidth: '800px', maxHeight: '90vh', overflowY: 'auto', borderRadius: '24px', padding: '40px', position: 'relative' }}>

            <button
              onClick={() => setSelectedReport(null)}
              style={{ position: 'absolute', top: '24px', right: '24px', background: '#f1f5f9', border: 'none', width: '40px', height: '40px', borderRadius: '50%', cursor: 'pointer', fontWeight: 'bold', fontSize: '1.2rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
            >
              ✕
            </button>

            <h3 style={{ fontSize: '1.8rem', marginBottom: '8px' }}>{selectedReport.targetRole} Report</h3>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '32px' }}>Analyzed on {new Date(selectedReport.createdAt).toLocaleDateString()}</p>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '24px', marginBottom: '40px' }}>
              <div style={{ padding: '32px', background: '#f8fafc', borderRadius: '16px', textAlign: 'center', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                <h4 style={{ color: 'var(--text-secondary)', marginBottom: '16px', fontWeight: 600 }}>ATS Match Score</h4>
                <div style={{ fontSize: '4rem', fontWeight: 800, color: selectedReport.atsScore >= 75 ? '#10b981' : selectedReport.atsScore >= 50 ? '#f59e0b' : '#ef4444', lineHeight: 1 }}>
                  {selectedReport.atsScore}<span style={{ fontSize: '2rem', color: 'var(--text-secondary)' }}>/100</span>
                </div>
              </div>
              <div style={{ padding: '32px', background: '#f8fafc', borderRadius: '16px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                <h4 style={{ color: 'var(--text-secondary)', marginBottom: '16px', fontWeight: 600 }}>Summary</h4>
                <p style={{ fontSize: '1.1rem', lineHeight: 1.7, color: 'var(--text-primary)' }}>{selectedReport.analysis?.summary}</p>
              </div>
            </div>

            {selectedReport.skillComparison && selectedReport.skillComparison.length > 0 && (
              <div style={{ marginBottom: '40px' }}>
                <h4 style={{ fontSize: '1.2rem', fontWeight: 600, marginBottom: '24px' }}>Target Role Skill Match</h4>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '16px' }}>
                  {selectedReport.skillComparison.map((item, idx) => (
                    <div key={idx} style={{
                      padding: '16px',
                      borderRadius: '12px',
                      border: `1px solid ${item.present ? '#34d399' : '#f87171'}`,
                      background: item.present ? 'rgba(16, 185, 129, 0.05)' : 'rgba(239, 68, 68, 0.05)',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px'
                    }}>
                      {item.present ? <CheckCircle className="w-5 h-5" style={{ color: '#10b981' }} /> : <AlertTriangle className="w-5 h-5" style={{ color: '#ef4444' }} />}
                      <span style={{ fontWeight: 600, color: item.present ? '#047857' : '#b91c1c' }}>{item.skill}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '32px' }}>
              <div>
                <h4 style={{ display: 'flex', alignItems: 'center', gap: '12px', color: '#10b981', marginBottom: '24px', fontSize: '1.2rem', fontWeight: 600 }}>
                  <CheckCircle className="w-6 h-6" /> Strong Areas
                </h4>
                <ul style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  {selectedReport.strongAreas?.map((area, i) => (
                    <li key={i} style={{ padding: '16px', background: 'rgba(16, 185, 129, 0.1)', color: '#047857', borderRadius: '12px', fontSize: '1rem', fontWeight: 500 }}>{area}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 style={{ display: 'flex', alignItems: 'center', gap: '12px', color: '#ef4444', marginBottom: '24px', fontSize: '1.2rem', fontWeight: 600 }}>
                  <AlertTriangle className="w-6 h-6" /> Priority Gaps
                </h4>
                <ul style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  {selectedReport.priorityGaps?.map((gap, i) => (
                    <li key={i} style={{ padding: '16px', background: 'rgba(239, 68, 68, 0.1)', color: '#b91c1c', borderRadius: '12px', fontSize: '1rem', fontWeight: 500 }}>{gap}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const CheckItem = ({ label, present }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px', background: present ? 'rgba(16,185,129,0.05)' : 'rgba(239,68,68,0.05)', border: `1px solid ${present ? '#34d399' : '#f87171'}`, borderRadius: '8px' }}>
    {present ? <CheckCircle className="w-5 h-5" style={{ color: '#10b981' }}/> : <XCircle className="w-5 h-5" style={{ color: '#ef4444' }}/>}
    <span style={{ fontSize: '0.95rem', fontWeight: 500, color: present ? '#047857' : '#b91c1c' }}>{label}</span>
  </div>
);

const ResumeUploadView = () => {
  const [file, setFile] = useState(null);
  const [targetRole, setTargetRole] = useState('');
  const [customRole, setCustomRole] = useState('');
  const [roles, setRoles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [parsingStep, setParsingStep] = useState(0);

  useEffect(() => {
    const fetchRoles = async () => {
      try {
        const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5001';
        const res = await fetch(`${API_URL}/api/roles`);
        const data = await res.json();
        if (res.ok) {
          setRoles(data);
        }
      } catch (err) {
        console.error("Failed to fetch roles:", err);
      }
    };
    fetchRoles();
  }, []);

  const handleUpload = async (e) => {
    e.preventDefault();
    const finalRole = targetRole === 'other' ? customRole : targetRole;

    if (!file || !finalRole) {
      return setError('Please provide both a PDF file and a target role.');
    }

    setError('');
    setLoading(true);
    setParsingStep(1);
    setResult(null);

    // Simulate parsing steps while waiting
    const interval = setInterval(() => {
      setParsingStep(prev => (prev < 4 ? prev + 1 : prev));
    }, 2500);

    // Save custom role to db if needed
    if (targetRole === 'other' && customRole) {
      try {
        const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5001';
        await fetch(`${API_URL}/api/roles`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name: customRole })
        });
      } catch (err) {}
    }

    const formData = new FormData();
    formData.append('resume', file);
    formData.append('targetRole', finalRole);

    try {
      const token = localStorage.getItem('token');
      const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5001';
      const res = await fetch(`${API_URL}/api/resume/upload`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`
        },
        body: formData
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Failed to analyze resume');

      clearInterval(interval);
      setParsingStep(5);
      setResult(data);
    } catch (err) {
      clearInterval(interval);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    const fileUrl = file ? URL.createObjectURL(file) : '';
    return (
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '32px', height: 'calc(100vh - 120px)' }}>
        <div className="glass-card" style={{ background: '#fff', borderRadius: '16px', overflow: 'hidden', border: '1px solid var(--card-border)' }}>
          <iframe src={fileUrl} width="100%" height="100%" style={{ border: 'none' }} title="Resume Preview" />
        </div>
        
        <div className="glass-card" style={{ padding: '40px', background: '#fff', borderRadius: '16px', border: '1px solid var(--card-border)', display: 'flex', flexDirection: 'column' }}>
          <h2 style={{ fontSize: '1.5rem', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '12px' }}>
            <Loader2 className="w-6 h-6" style={{ color: 'var(--accent-primary)', animation: 'spin 2s linear infinite' }} />
            Analyzing Resume
          </h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '32px' }}>We are matching your profile against real market data.</p>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
               {parsingStep > 1 ? <CheckCircle className="w-6 h-6" style={{ color: '#10b981' }}/> : (parsingStep === 1 ? <Loader2 className="w-6 h-6" style={{ color: 'var(--accent-primary)', animation: 'spin 2s linear infinite' }}/> : <div style={{ width: '24px', height: '24px', borderRadius: '50%', border: '2px solid #e2e8f0' }} />)}
               <span style={{ fontSize: '1.1rem', color: parsingStep >= 1 ? '#000' : 'var(--text-secondary)', fontWeight: parsingStep === 1 ? 600 : 400 }}>Extracting PDF text...</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
               {parsingStep > 2 ? <CheckCircle className="w-6 h-6" style={{ color: '#10b981' }}/> : (parsingStep === 2 ? <Loader2 className="w-6 h-6" style={{ color: 'var(--accent-primary)', animation: 'spin 2s linear infinite' }}/> : <div style={{ width: '24px', height: '24px', borderRadius: '50%', border: '2px solid #e2e8f0' }} />)}
               <span style={{ fontSize: '1.1rem', color: parsingStep >= 2 ? '#000' : 'var(--text-secondary)', fontWeight: parsingStep === 2 ? 600 : 400 }}>Identifying GitHub & Portfolio...</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
               {parsingStep > 3 ? <CheckCircle className="w-6 h-6" style={{ color: '#10b981' }}/> : (parsingStep === 3 ? <Loader2 className="w-6 h-6" style={{ color: 'var(--accent-primary)', animation: 'spin 2s linear infinite' }}/> : <div style={{ width: '24px', height: '24px', borderRadius: '50%', border: '2px solid #e2e8f0' }} />)}
               <span style={{ fontSize: '1.1rem', color: parsingStep >= 3 ? '#000' : 'var(--text-secondary)', fontWeight: parsingStep === 3 ? 600 : 400 }}>Scanning Projects & Experience...</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
               {parsingStep > 4 ? <CheckCircle className="w-6 h-6" style={{ color: '#10b981' }}/> : (parsingStep === 4 ? <Loader2 className="w-6 h-6" style={{ color: 'var(--accent-primary)', animation: 'spin 2s linear infinite' }}/> : <div style={{ width: '24px', height: '24px', borderRadius: '50%', border: '2px solid #e2e8f0' }} />)}
               <span style={{ fontSize: '1.1rem', color: parsingStep >= 4 ? '#000' : 'var(--text-secondary)', fontWeight: parsingStep === 4 ? 600 : 400 }}>Generating Market Match Score...</span>
            </div>
          </div>
          
          <div style={{ marginTop: 'auto', padding: '16px', background: '#f8fafc', borderRadius: '12px', textAlign: 'center', color: 'var(--text-secondary)' }}>
            This usually takes 10-15 seconds.
          </div>
          <style>{`
            @keyframes spin { 100% { transform: rotate(360deg); } }
          `}</style>
        </div>
      </div>
    );
  }

  if (result) {
    const fileUrl = file ? URL.createObjectURL(file) : '';
    const m = result.marketAnalysis || {};
    const checks = result.basicChecks || {};
    
    return (
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '32px', height: 'calc(100vh - 120px)' }}>
        <div className="glass-card" style={{ background: '#fff', borderRadius: '16px', overflow: 'hidden', border: '1px solid var(--card-border)' }}>
          <iframe src={fileUrl} width="100%" height="100%" style={{ border: 'none' }} title="Resume Preview" />
        </div>
        
        <div className="glass-card" style={{ background: '#fff', borderRadius: '16px', border: '1px solid var(--card-border)', overflowY: 'auto', display: 'flex', flexDirection: 'column' }}>
          <div style={{ padding: '24px 32px', borderBottom: '1px solid var(--card-border)', position: 'sticky', top: 0, background: '#fff', zIndex: 10, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h2 style={{ fontSize: '1.5rem', margin: 0 }}>Market Analysis Report</h2>
            <button onClick={() => setResult(null)} className="btn-secondary" style={{ padding: '8px 16px', borderRadius: '8px', cursor: 'pointer', border: '1px solid var(--card-border)', background: '#fff' }}>Analyze Another</button>
          </div>
          
          <div style={{ padding: '32px', display: 'flex', flexDirection: 'column', gap: '32px' }}>
            
            <div>
              <h3 style={{ fontSize: '1.1rem', marginBottom: '16px', color: 'var(--text-secondary)' }}>Basic Structure Checks</h3>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                 <CheckItem label="GitHub Links" present={checks.hasGithub} />
                 <CheckItem label="Portfolio / Personal Site" present={checks.hasPortfolio} />
                 <CheckItem label="Projects Section" present={checks.hasProjects} />
                 <CheckItem label="Experience Section" present={checks.hasExperience} />
              </div>
            </div>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '24px' }}>
              <div style={{ padding: '24px', background: '#f8fafc', borderRadius: '16px', textAlign: 'center' }}>
                <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '8px' }}>Market Match</div>
                <div style={{ fontSize: '3rem', fontWeight: 800, color: (m.atsScore || result.atsScore) >= 75 ? '#10b981' : (m.atsScore || result.atsScore) >= 50 ? '#f59e0b' : '#ef4444', lineHeight: 1 }}>
                  {m.atsScore || result.atsScore}<span style={{ fontSize: '1.5rem', color: 'var(--text-secondary)' }}>/100</span>
                </div>
              </div>
              <div style={{ padding: '24px', background: '#f8fafc', borderRadius: '16px' }}>
                <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '8px' }}>Executive Summary</div>
                <p style={{ fontSize: '1rem', lineHeight: 1.5 }}>{m.executiveSummary || result.analysis?.summary}</p>
              </div>
            </div>
            
            {m.strongestAreas?.length > 0 && (
              <div>
                <h3 style={{ fontSize: '1.2rem', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}><CheckCircle className="w-5 h-5" style={{color: '#10b981'}}/> Strongest Areas</h3>
                <ul style={{ display: 'flex', flexDirection: 'column', gap: '12px', listStyle: 'none', padding: 0 }}>
                   {m.strongestAreas.map((area, i) => (
                     <li key={i} style={{ padding: '16px', background: 'rgba(16,185,129,0.05)', color: '#047857', borderRadius: '12px', fontSize: '0.95rem' }}>{area}</li>
                   ))}
                </ul>
              </div>
            )}
            
            {m.missingHighImpactSkills?.length > 0 && (
              <div>
                <h3 style={{ fontSize: '1.2rem', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}><AlertTriangle className="w-5 h-5" style={{color: '#ef4444'}}/> Critical Missing Skills</h3>
                <ul style={{ display: 'flex', flexDirection: 'column', gap: '12px', listStyle: 'none', padding: 0 }}>
                   {m.missingHighImpactSkills.map((gap, i) => (
                     <li key={i} style={{ padding: '16px', background: 'rgba(239,68,68,0.05)', color: '#b91c1c', borderRadius: '12px', fontSize: '0.95rem' }}>{gap}</li>
                   ))}
                </ul>
              </div>
            )}
            
            {m.seniorityGaps?.length > 0 && (
              <div>
                <h3 style={{ fontSize: '1.2rem', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}><AlertTriangle className="w-5 h-5" style={{color: '#f59e0b'}}/> Seniority Gaps</h3>
                <ul style={{ display: 'flex', flexDirection: 'column', gap: '12px', listStyle: 'none', padding: 0 }}>
                   {m.seniorityGaps.map((gap, i) => (
                     <li key={i} style={{ padding: '16px', background: 'rgba(245,158,11,0.05)', color: '#b45309', borderRadius: '12px', fontSize: '0.95rem' }}>{gap}</li>
                   ))}
                </ul>
              </div>
            )}
            
            {m.rolePositioning && (
              <div style={{ padding: '24px', background: '#f8fafc', borderRadius: '16px' }}>
                <h3 style={{ fontSize: '1.1rem', marginBottom: '8px' }}>Role Positioning</h3>
                <p style={{ fontSize: '0.95rem', lineHeight: 1.5 }}>{m.rolePositioning}</p>
              </div>
            )}
            
            {m.prioritizedRecommendations?.length > 0 && (
              <div>
                <h3 style={{ fontSize: '1.2rem', marginBottom: '16px' }}>Actionable Recommendations</h3>
                <ul style={{ display: 'flex', flexDirection: 'column', gap: '12px', paddingLeft: '20px' }}>
                   {m.prioritizedRecommendations.map((rec, i) => (
                     <li key={i} style={{ fontSize: '0.95rem', lineHeight: 1.5, marginBottom: '8px' }}>{rec}</li>
                   ))}
                </ul>
              </div>
            )}
            
            {m.finalHiringReadinessSummary && (
              <div style={{ padding: '24px', background: 'rgba(59, 130, 246, 0.05)', border: '1px solid rgba(59, 130, 246, 0.2)', borderRadius: '16px' }}>
                <h3 style={{ fontSize: '1.1rem', marginBottom: '8px', color: '#1d4ed8' }}>Hiring Readiness Summary</h3>
                <p style={{ fontSize: '0.95rem', lineHeight: 1.5, color: '#1e3a8a' }}>{m.finalHiringReadinessSummary}</p>
              </div>
            )}
            
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="glass-card" style={{ padding: '40px', background: '#fff', borderRadius: '16px', border: '1px solid var(--card-border)' }}>
        <h2 style={{ fontSize: '1.5rem', marginBottom: '8px' }}>Analyze New Resume</h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '32px' }}>Upload your PDF resume to get an AI-powered ATS score and gap analysis.</p>

        {error && (
          <div style={{ padding: '16px', background: '#fee2e2', color: '#b91c1c', borderRadius: '8px', marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <AlertTriangle className="w-5 h-5" />
            {error}
          </div>
        )}

        <form onSubmit={handleUpload} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '8px', fontWeight: 600 }}>Target Role</label>
            <select
              value={targetRole}
              onChange={(e) => setTargetRole(e.target.value)}
              style={{ width: '100%', padding: '16px', borderRadius: '12px', border: '1px solid var(--card-border)', background: '#f8fafc', fontSize: '1rem', outline: 'none', marginBottom: targetRole === 'other' ? '16px' : '0' }}
              required
            >
              <option value="" disabled>Select your target role</option>
              {roles.map((role) => (
                <option key={role._id} value={role.name}>{role.name}</option>
              ))}
              <option value="other">Other</option>
            </select>
            
            {targetRole === 'other' && (
              <input
                type="text"
                value={customRole}
                onChange={(e) => setCustomRole(e.target.value)}
                placeholder="Enter your custom role (e.g. Data Scientist)"
                style={{ width: '100%', padding: '16px', borderRadius: '12px', border: '1px solid var(--card-border)', background: '#f8fafc', fontSize: '1rem', outline: 'none' }}
                required
              />
            )}
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '8px', fontWeight: 600 }}>Upload Resume (PDF)</label>
            <div style={{ position: 'relative', width: '100%', padding: '40px', border: '2px dashed var(--card-border)', borderRadius: '12px', background: '#f8fafc', textAlign: 'center', cursor: 'pointer', transition: 'border 0.2s ease' }}
              onDragOver={(e) => { e.preventDefault(); e.currentTarget.style.borderColor = 'var(--accent-primary)'; }}
              onDragLeave={(e) => { e.preventDefault(); e.currentTarget.style.borderColor = 'var(--card-border)'; }}
              onDrop={(e) => { e.preventDefault(); e.currentTarget.style.borderColor = 'var(--card-border)'; if (e.dataTransfer.files[0]) setFile(e.dataTransfer.files[0]); }}>

              <input
                type="file"
                accept="application/pdf"
                onChange={(e) => setFile(e.target.files[0])}
                style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', opacity: 0, cursor: 'pointer' }}
                required
              />
              <UploadCloud className="w-10 h-10 mx-auto" style={{ color: 'var(--text-secondary)', marginBottom: '16px' }} />
              {file ? (
                <div style={{ fontWeight: 600, color: 'var(--accent-primary)' }}>{file.name}</div>
              ) : (
                <>
                  <div style={{ fontWeight: 600, marginBottom: '4px' }}>Click to upload or drag and drop</div>
                  <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>PDF only (Max 5MB)</div>
                </>
              )}
            </div>
          </div>

          <button disabled={loading} type="submit" className="btn-primary" style={{ padding: '16px', borderRadius: '12px', fontSize: '1.1rem', border: 'none', cursor: 'pointer' }}>
            Analyze My Resume
          </button>
        </form>
      </div>
    </div>
  );
};

const RoadmapView = () => {
  const [resumes, setResumes] = useState([]);
  const [expandedResume, setExpandedResume] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchResumes = async () => {
      try {
        const token = localStorage.getItem('token');
        const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5001';
        const res = await fetch(`${API_URL}/api/resume`, {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        const data = await res.json();
        if (res.ok) {
          setResumes(data);
        }
      } catch (err) {
        console.error("Failed to fetch resumes:", err);
      }
    };
    fetchResumes();
  }, []);

  return (
    <div>
      <h2 style={{ fontSize: '1.5rem', marginBottom: '8px', textTransform: 'capitalize' }}>Your Dream Career Roadmap</h2>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '32px' }}>Personalized skill maps based on your resume analyses.</p>
      
      {resumes.length === 0 ? (
        <div className="glass-card" style={{ padding: '40px', background: '#fff', textAlign: 'center', borderRadius: '16px' }}>
          <p style={{ color: 'var(--text-secondary)' }}>You haven't analyzed any resumes yet. Upload a resume to get your personalized roadmap!</p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {resumes.map(resume => (
            <div key={resume._id} className="glass-card" style={{ background: '#fff', borderRadius: '16px', border: '1px solid var(--card-border)', overflow: 'hidden' }}>
              <div 
                onClick={() => setExpandedResume(expandedResume === resume._id ? null : resume._id)}
                style={{ padding: '24px', cursor: 'pointer', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: expandedResume === resume._id ? '#f8fafc' : '#fff' }}
              >
                <div>
                  <h3 style={{ fontSize: '1.25rem', marginBottom: '4px' }}>{resume.targetRole} Track</h3>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Analyzed on {new Date(resume.createdAt).toLocaleDateString()} • {resume.skillComparison?.length || 0} skills mapped</p>
                </div>
                <div style={{ transform: expandedResume === resume._id ? 'rotate(90deg)' : 'rotate(0deg)', transition: 'transform 0.2s' }}>
                  <ChevronRight className="w-6 h-6" style={{ color: 'var(--text-secondary)' }} />
                </div>
              </div>
              
              {expandedResume === resume._id && (
                <div style={{ padding: '24px', borderTop: '1px solid var(--card-border)' }}>
                  {(!resume.skillComparison || resume.skillComparison.length === 0) ? (
                    <p style={{ color: 'var(--text-secondary)', fontStyle: 'italic' }}>No skills mapped for this role yet.</p>
                  ) : (
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '16px' }}>
                      {resume.skillComparison.map((item, idx) => (
                        <div key={idx} style={{ 
                          padding: '16px', 
                          border: `1px solid ${item.present ? '#34d399' : 'var(--card-border)'}`, 
                          borderRadius: '12px', 
                          background: item.present ? 'rgba(16, 185, 129, 0.05)' : '#f8fafc', 
                          display: 'flex', 
                          flexDirection: 'column', 
                          gap: '16px' 
                        }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <h4 style={{ fontSize: '1.05rem', fontWeight: 600 }}>{item.skill}</h4>
                            {item.present && <CheckCircle className="w-4 h-4" style={{ color: '#10b981' }} />}
                          </div>
                          <button 
                            onClick={(e) => { e.stopPropagation(); navigate(`/course/${resume._id}/${encodeURIComponent(item.skill)}`); }}
                            className={item.present ? "btn-secondary" : "btn-primary"} 
                            style={{ padding: '8px 16px', borderRadius: '8px', fontSize: '0.9rem', width: '100%', border: item.present ? '1px solid #10b981' : 'none', color: item.present ? '#047857' : undefined, background: item.present ? '#fff' : undefined, cursor: 'pointer' }}
                          >
                            {item.present ? 'Review Skill' : 'Start Learning'}
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

function Dashboard() {
  const [activeTab, setActiveTab] = useState('overview');
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('user');
    return saved ? JSON.parse(saved) : null;
  });
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/login');
    }
  }, [navigate]);

  const [loadingWaitlist, setLoadingWaitlist] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/');
  };

  const handleWaitlist = async () => {
    try {
      setLoadingWaitlist(true);
      const token = localStorage.getItem('token');
      const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5001';

      const orderRes = await fetch(`${API_URL}/api/payment/create-order`, {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const order = await orderRes.json();
      if (!orderRes.ok) throw new Error(order.message);

      const options = {
        key: import.meta.env.VITE_RZP_KEY_ID || 'rzp_live_Sm3WrloDwRzmM8',
        amount: order.amount,
        currency: order.currency,
        name: "Playtree",
        description: "Premium Waitlist (₹249)",
        order_id: order.id,
        handler: async function (response) {
          const verifyRes = await fetch(`${API_URL}/api/payment/verify`, {
            method: 'POST',
            headers: {
              'Authorization': `Bearer ${token}`,
              'Content-Type': 'application/json'
            },
            body: JSON.stringify(response)
          });
          const verifyData = await verifyRes.json();
          if (verifyData.success) {
            const updatedUser = { ...user, isOnWaitlist: true, isPro: true };
            localStorage.setItem('user', JSON.stringify(updatedUser));
            setUser(updatedUser);
            alert('Successfully joined the Premium Waitlist!');
          }
        },
        theme: { color: "#ea580c" }
      };

      const rzp = new window.Razorpay(options);
      rzp.on('payment.failed', function () {
        setLoadingWaitlist(false);
      });
      rzp.open();
    } catch (err) {
      alert(err.message);
      setLoadingWaitlist(false);
    }
  };

  const tabs = [
    { id: 'overview', label: 'Overview', icon: <LayoutDashboard className="w-5 h-5" /> },
    { id: 'resumes', label: 'My Resumes', icon: <FileText className="w-5 h-5" /> },
    { id: 'roadmaps', label: 'Roadmaps', icon: <Map className="w-5 h-5" /> },
    { id: 'assessments', label: 'Assessments', icon: <Award className="w-5 h-5" /> },
    { id: 'settings', label: 'Settings', icon: <Settings className="w-5 h-5" /> },
  ];

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: 'var(--bg-color)' }}>
      <aside style={{ width: '250px', background: '#fff', borderRight: '1px solid var(--card-border)', display: 'flex', flexDirection: 'column', padding: '24px 0', position: 'sticky', top: 0, height: '100vh' }}>
        <div style={{ padding: '0 24px', display: 'flex', alignItems: 'center', marginBottom: '40px', overflow: 'hidden' }}>
          <img src={logoUrl} alt="Playtree Logo" style={{ height: '60px', width: 'auto', transform: 'scale(3.5)', transformOrigin: 'left center' }} />
        </div>

        <nav style={{ flex: 1, padding: '0 12px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '12px 16px',
                borderRadius: '8px',
                width: '100%',
                textAlign: 'left',
                fontSize: '0.95rem',
                fontWeight: 600,
                color: activeTab === tab.id ? 'var(--accent-primary)' : 'var(--text-secondary)',
                background: activeTab === tab.id ? 'rgba(249, 115, 22, 0.1)' : 'transparent',
                transition: 'all 0.2s ease',
                border: 'none',
                cursor: 'pointer'
              }}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </nav>

        <div style={{ padding: '0 12px', marginTop: 'auto' }}>
          {!user?.isOnWaitlist && (
            <div style={{ background: 'linear-gradient(135deg, #f59e0b, #ea580c)', padding: '16px', borderRadius: '12px', color: '#fff', marginBottom: '16px' }}>
              <h4 style={{ fontWeight: 700, marginBottom: '8px', fontSize: '0.95rem' }}>Premium is Coming!</h4>
              <p style={{ fontSize: '0.8rem', marginBottom: '12px', opacity: 0.9 }}>Join the waitlist for $3 lifetime access (first 100 users).</p>
              <button disabled={loadingWaitlist} onClick={handleWaitlist} style={{ width: '100%', padding: '8px', borderRadius: '6px', background: '#fff', color: '#ea580c', border: 'none', fontWeight: 700, cursor: 'pointer', fontSize: '0.85rem' }}>
                {loadingWaitlist ? 'Joining...' : 'Join Waitlist (₹249)'}
              </button>
            </div>
          )}
          {user?.isOnWaitlist && (
            <div style={{ background: 'rgba(16, 185, 129, 0.1)', border: '1px solid #10b981', padding: '16px', borderRadius: '12px', color: '#047857', marginBottom: '16px' }}>
              <h4 style={{ fontWeight: 700, marginBottom: '8px', fontSize: '0.95rem', display: 'flex', alignItems: 'center', gap: '6px' }}><CheckCircle className="w-4 h-4" /> Waitlist Joined!</h4>
              <p style={{ fontSize: '0.8rem', lineHeight: 1.4 }}>Thank you! We will bring the learning track for your dream job in less than 3 days. As an early adopter, you have secured lifetime access for just $3!</p>
            </div>
          )}
          <button
            onClick={handleLogout}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              padding: '12px 16px',
              borderRadius: '8px',
              width: '100%',
              textAlign: 'left',
              fontSize: '0.95rem',
              fontWeight: 600,
              color: 'var(--text-secondary)',
              border: 'none',
              background: 'transparent',
              cursor: 'pointer'
            }}
          >
            <LogOut className="w-5 h-5" />
            Log out
          </button>
        </div>
      </aside>

      <main style={{ flex: 1, padding: '40px', maxWidth: '1000px', margin: '0 auto' }}>
        <header style={{ marginBottom: '40px' }}>
          <h1 style={{ fontSize: '2rem', textTransform: 'capitalize', marginBottom: '8px' }}>
            {tabs.find(t => t.id === activeTab)?.label}
          </h1>
          <p style={{ color: 'var(--text-secondary)' }}>
            {activeTab === 'overview' ? 'Track your goals and continue your journey.' :
              activeTab === 'resumes' ? 'Upload a resume to begin a new analysis.' :
                'Manage your career assets and settings.'}
          </p>
        </header>

        {activeTab === 'overview' ? (
          <OverviewDashboardView isPro={user?.isPro} />
        ) : activeTab === 'resumes' ? (
          <ResumeUploadView />
        ) : activeTab === 'roadmaps' ? (
          <RoadmapView />
        ) : (
          <div className="glass-card" style={{ padding: '40px', background: '#fff', minHeight: '400px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '16px' }}>
            <div style={{ textAlign: 'center', color: 'var(--text-secondary)' }}>
              <div style={{ width: '64px', height: '64px', background: '#f8fafc', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px auto' }}>
                {tabs.find(t => t.id === activeTab)?.icon}
              </div>
              <h3 style={{ fontSize: '1.25rem', color: 'var(--text-primary)', marginBottom: '8px' }}>{tabs.find(t => t.id === activeTab)?.label} Content</h3>
              <p>This section is under construction.</p>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default Dashboard;
