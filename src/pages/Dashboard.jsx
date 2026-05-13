import React, { useState, useEffect } from 'react';
import { LayoutDashboard, FileText, Map, Award, Settings, LogOut, UploadCloud, CheckCircle, AlertTriangle, ChevronRight, XCircle, Search, Loader2, Calendar } from 'lucide-react';
import { useNavigate, useLocation, Outlet, Link, useOutletContext } from 'react-router-dom';
import logoUrl from '../assets/logo_playtree.png';

export const formatText = (text) => text ? text.replace(/\*\*/g, '') : '';

export const OverviewDashboardView = () => {
  const { isPro, handleWaitlist, loadingWaitlist } = useOutletContext() || {};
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

            {(() => {
              const m = selectedReport.marketAnalysis || {};
              const atsScore = m.atsScore || selectedReport.atsScore;
              return (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px' }}>
                    <div style={{ padding: '24px', background: '#f8fafc', borderRadius: '16px', textAlign: 'center' }}>
                      <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '8px' }}>Market Match</div>
                      <div style={{ fontSize: '3rem', fontWeight: 800, color: atsScore >= 75 ? '#10b981' : atsScore >= 50 ? '#f59e0b' : '#ef4444', lineHeight: 1 }}>
                        {atsScore}<span style={{ fontSize: '1.5rem', color: 'var(--text-secondary)' }}>/100</span>
                      </div>
                    </div>
                    <div style={{ padding: '24px', background: '#f8fafc', borderRadius: '16px', filter: !isPro ? 'blur(5px)' : 'none', opacity: !isPro ? 0.6 : 1, userSelect: !isPro ? 'none' : 'auto' }}>
                      <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '8px' }}>Executive Summary</div>
                      <p style={{ fontSize: '1rem', lineHeight: 1.5 }}>{formatText(m.executiveSummary || selectedReport.analysis?.summary)}</p>
                    </div>
                  </div>

                  <div style={{ position: 'relative' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '32px', filter: !isPro ? 'blur(6px)' : 'none', opacity: !isPro ? 0.4 : 1, transition: 'all 0.3s ease', pointerEvents: !isPro ? 'none' : 'auto', userSelect: !isPro ? 'none' : 'auto' }}>

                      {m.strongestAreas?.length > 0 ? (
                        <div>
                          <h3 style={{ fontSize: '1.2rem', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}><CheckCircle className="w-5 h-5" style={{ color: '#10b981' }} /> Strongest Areas</h3>
                          <ul style={{ display: 'flex', flexDirection: 'column', gap: '12px', listStyle: 'none', padding: 0 }}>
                            {m.strongestAreas.map((area, i) => (
                              <li key={i} style={{ padding: '16px', background: 'rgba(16,185,129,0.05)', color: '#047857', borderRadius: '12px', fontSize: '0.95rem' }}>{formatText(area)}</li>
                            ))}
                          </ul>
                        </div>
                      ) : (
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
                      )}

                      {m.missingHighImpactSkills?.length > 0 && (
                        <div>
                          <h3 style={{ fontSize: '1.2rem', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}><AlertTriangle className="w-5 h-5" style={{ color: '#ef4444' }} /> Critical Missing Skills</h3>
                          <ul style={{ display: 'flex', flexDirection: 'column', gap: '12px', listStyle: 'none', padding: 0 }}>
                            {m.missingHighImpactSkills.map((gap, i) => (
                              <li key={i} style={{ padding: '16px', background: 'rgba(239,68,68,0.05)', color: '#b91c1c', borderRadius: '12px', fontSize: '0.95rem' }}>
                                {typeof gap === 'string' ? formatText(gap) : (
                                  <>
                                    <div style={{ fontWeight: 700, marginBottom: '4px' }}>{gap.skill}</div>
                                    <div style={{ opacity: 0.9, fontSize: '0.9rem' }}>{formatText(gap.impact)}</div>
                                  </>
                                )}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {m.suggestedProjects?.length > 0 && (
                        <div>
                          <h3 style={{ fontSize: '1.2rem', marginBottom: '16px' }}>Suggested High-Impact Projects</h3>
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                            {m.suggestedProjects.map((proj, i) => (
                              <div key={i} style={{ padding: '16px', background: '#f8fafc', borderRadius: '12px', border: '1px solid var(--card-border)' }}>
                                {typeof proj === 'string' ? formatText(proj) : (
                                  <>
                                    <div style={{ fontWeight: 700, marginBottom: '8px', color: 'var(--accent-primary)' }}>{proj.title}</div>
                                    <div style={{ fontSize: '0.9rem', marginBottom: '8px', lineHeight: 1.4 }}>{formatText(proj.description)}</div>
                                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                                      {proj.technologies?.map((tech, j) => (
                                        <span key={j} style={{ padding: '2px 8px', background: '#e2e8f0', borderRadius: '4px', fontSize: '0.75rem' }}>{tech}</span>
                                      ))}
                                    </div>
                                  </>
                                )}
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {m.seniorityGaps?.length > 0 && (
                        <div>
                          <h3 style={{ fontSize: '1.2rem', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}><AlertTriangle className="w-5 h-5" style={{ color: '#f59e0b' }} /> Seniority Gaps</h3>
                          <ul style={{ display: 'flex', flexDirection: 'column', gap: '12px', listStyle: 'none', padding: 0 }}>
                            {m.seniorityGaps.map((gap, i) => (
                              <li key={i} style={{ padding: '16px', background: 'rgba(245,158,11,0.05)', color: '#b45309', borderRadius: '12px', fontSize: '0.95rem' }}>{formatText(gap)}</li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {m.rolePositioning && (
                        <div style={{ padding: '24px', background: '#f8fafc', borderRadius: '16px' }}>
                          <h3 style={{ fontSize: '1.1rem', marginBottom: '8px' }}>Role Positioning</h3>
                          <p style={{ fontSize: '0.95rem', lineHeight: 1.5 }}>{formatText(m.rolePositioning)}</p>
                        </div>
                      )}

                      {m.prioritizedRecommendations?.length > 0 && (
                        <div>
                          <h3 style={{ fontSize: '1.2rem', marginBottom: '16px' }}>Actionable Recommendations</h3>
                          <ul style={{ display: 'flex', flexDirection: 'column', gap: '12px', paddingLeft: '20px' }}>
                            {m.prioritizedRecommendations.map((rec, i) => (
                              <li key={i} style={{ fontSize: '0.95rem', lineHeight: 1.5, marginBottom: '8px' }}>{formatText(rec)}</li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {m.finalHiringReadinessSummary && (
                        <div style={{ padding: '24px', background: 'rgba(59, 130, 246, 0.05)', border: '1px solid rgba(59, 130, 246, 0.2)', borderRadius: '16px' }}>
                          <h3 style={{ fontSize: '1.1rem', marginBottom: '8px', color: '#1d4ed8' }}>Hiring Readiness Summary</h3>
                          <p style={{ fontSize: '0.95rem', lineHeight: 1.5, color: '#1e3a8a' }}>{formatText(m.finalHiringReadinessSummary)}</p>
                        </div>
                      )}
                    </div>
                    {!isPro && (
                      <div style={{ position: 'absolute', top: '10%', left: 0, right: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', zIndex: 10 }}>
                        <div style={{ background: '#fff', padding: '32px', borderRadius: '16px', boxShadow: '0 10px 25px rgba(0,0,0,0.1)', textAlign: 'center', maxWidth: '400px', border: '1px solid var(--card-border)' }}>
                          <div style={{ width: '48px', height: '48px', background: 'rgba(249,115,22,0.1)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px', color: '#ea580c' }}>
                            <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path></svg>
                          </div>
                          <h3 style={{ fontSize: '1.25rem', marginBottom: '8px', color: 'var(--text-primary)' }}>Unlock Deep Market Insights</h3>
                          <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '24px' }}>Get the full executive summary, skill gap analysis, and actionable hiring recommendations.</p>
                          <button onClick={handleWaitlist} disabled={loadingWaitlist} style={{ width: '100%', padding: '12px', borderRadius: '8px', background: 'var(--accent-primary)', color: '#fff', fontWeight: 600, border: 'none', cursor: 'pointer', transition: 'all 0.2s', boxShadow: '0 4px 6px -1px rgba(234,88,12,0.2)' }}>
                            {loadingWaitlist ? 'Processing...' : 'Unlock Full Report for ₹99'}
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              );
            })()}
          </div>
        </div>
      )}
    </div>
  );
};

const CheckItem = ({ label, present }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px', background: present ? 'rgba(16,185,129,0.05)' : 'rgba(239,68,68,0.05)', border: `1px solid ${present ? '#34d399' : '#f87171'}`, borderRadius: '8px' }}>
    {present ? <CheckCircle className="w-5 h-5" style={{ color: '#10b981' }} /> : <XCircle className="w-5 h-5" style={{ color: '#ef4444' }} />}
    <span style={{ fontSize: '0.95rem', fontWeight: 500, color: present ? '#047857' : '#b91c1c' }}>{label}</span>
  </div>
);

export const ResumeUploadView = () => {
  const { isPro, handleWaitlist, loadingWaitlist } = useOutletContext() || {};
  const [file, setFile] = useState(null);
  const [targetRole, setTargetRole] = useState('');
  const [customRole, setCustomRole] = useState('');
  const [roles, setRoles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [parsingStep, setParsingStep] = useState(0);
  const [downloadingDocx, setDownloadingDocx] = useState(false);

  const handleDownloadDocx = async () => {
    if (!result?._id) return;
    setDownloadingDocx(true);
    try {
      const token = localStorage.getItem('token');
      const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5001';
      const res = await fetch(`${API_URL}/api/resume/${result._id}/download-docx`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });

      if (res.ok) {
        const blob = await res.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `Recreated_Resume_${result.targetRole.replace(/\s+/g, '_')}.docx`;
        document.body.appendChild(a);
        a.click();
        a.remove();
      } else {
        alert('Failed to download recreated resume. Please try again.');
      }
    } catch (err) {
      console.error("Download Error:", err);
    } finally {
      setDownloadingDocx(false);
    }
  };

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
      } catch (err) { }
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
              {parsingStep > 1 ? <CheckCircle className="w-6 h-6" style={{ color: '#10b981' }} /> : (parsingStep === 1 ? <Loader2 className="w-6 h-6" style={{ color: 'var(--accent-primary)', animation: 'spin 2s linear infinite' }} /> : <div style={{ width: '24px', height: '24px', borderRadius: '50%', border: '2px solid #e2e8f0' }} />)}
              <span style={{ fontSize: '1.1rem', color: parsingStep >= 1 ? '#000' : 'var(--text-secondary)', fontWeight: parsingStep === 1 ? 600 : 400 }}>Extracting PDF text...</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              {parsingStep > 2 ? <CheckCircle className="w-6 h-6" style={{ color: '#10b981' }} /> : (parsingStep === 2 ? <Loader2 className="w-6 h-6" style={{ color: 'var(--accent-primary)', animation: 'spin 2s linear infinite' }} /> : <div style={{ width: '24px', height: '24px', borderRadius: '50%', border: '2px solid #e2e8f0' }} />)}
              <span style={{ fontSize: '1.1rem', color: parsingStep >= 2 ? '#000' : 'var(--text-secondary)', fontWeight: parsingStep === 2 ? 600 : 400 }}>Identifying GitHub & Portfolio...</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              {parsingStep > 3 ? <CheckCircle className="w-6 h-6" style={{ color: '#10b981' }} /> : (parsingStep === 3 ? <Loader2 className="w-6 h-6" style={{ color: 'var(--accent-primary)', animation: 'spin 2s linear infinite' }} /> : <div style={{ width: '24px', height: '24px', borderRadius: '50%', border: '2px solid #e2e8f0' }} />)}
              <span style={{ fontSize: '1.1rem', color: parsingStep >= 3 ? '#000' : 'var(--text-secondary)', fontWeight: parsingStep === 3 ? 600 : 400 }}>Scanning Projects & Experience...</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              {parsingStep > 4 ? <CheckCircle className="w-6 h-6" style={{ color: '#10b981' }} /> : (parsingStep === 4 ? <Loader2 className="w-6 h-6" style={{ color: 'var(--accent-primary)', animation: 'spin 2s linear infinite' }} /> : <div style={{ width: '24px', height: '24px', borderRadius: '50%', border: '2px solid #e2e8f0' }} />)}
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
            <div style={{ display: 'flex', gap: '12px' }}>
              {/* {isPro && (
                <button
                  disabled={downloadingDocx}
                  onClick={handleDownloadDocx}
                  className="btn-primary"
                  style={{ padding: '8px 16px', borderRadius: '8px', cursor: 'pointer', border: 'none', display: 'flex', alignItems: 'center', gap: '8px' }}
                >
                  {downloadingDocx ? <Loader2 className="w-4 h-4 animate-spin" /> : <FileText className="w-4 h-4" />}
                  {downloadingDocx ? 'Generating DOCX...' : 'Download Recreated Resume'}
                </button>
              )} */}
              <button onClick={() => setResult(null)} className="btn-secondary" style={{ padding: '8px 16px', borderRadius: '8px', cursor: 'pointer', border: '1px solid var(--card-border)', background: '#fff' }}>Analyze Another</button>
            </div>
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

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px' }}>
              <div style={{ padding: '24px', background: '#f8fafc', borderRadius: '16px', textAlign: 'center' }}>
                <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '8px' }}>Market Match</div>
                <div style={{ fontSize: '3rem', fontWeight: 800, color: (m.atsScore || result.atsScore) >= 75 ? '#10b981' : (m.atsScore || result.atsScore) >= 50 ? '#f59e0b' : '#ef4444', lineHeight: 1 }}>
                  {m.atsScore || result.atsScore}<span style={{ fontSize: '1.5rem', color: 'var(--text-secondary)' }}>/100</span>
                </div>
              </div>
              <div style={{ padding: '24px', background: '#f8fafc', borderRadius: '16px', filter: !isPro ? 'blur(5px)' : 'none', opacity: !isPro ? 0.6 : 1, userSelect: !isPro ? 'none' : 'auto' }}>
                <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '8px' }}>Executive Summary</div>
                <p style={{ fontSize: '1rem', lineHeight: 1.5 }}>{formatText(m.executiveSummary || result.analysis?.summary)}</p>
              </div>
            </div>

            <div style={{ position: 'relative' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '32px', filter: !isPro ? 'blur(6px)' : 'none', opacity: !isPro ? 0.4 : 1, transition: 'all 0.3s ease', pointerEvents: !isPro ? 'none' : 'auto', userSelect: !isPro ? 'none' : 'auto' }}>

                {m.strongestAreas?.length > 0 && (
                  <div>
                    <h3 style={{ fontSize: '1.2rem', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}><CheckCircle className="w-5 h-5" style={{ color: '#10b981' }} /> Strongest Areas</h3>
                    <ul style={{ display: 'flex', flexDirection: 'column', gap: '12px', listStyle: 'none', padding: 0 }}>
                      {m.strongestAreas.map((area, i) => (
                        <li key={i} style={{ padding: '16px', background: 'rgba(16,185,129,0.05)', color: '#047857', borderRadius: '12px', fontSize: '0.95rem' }}>{formatText(area)}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {m.missingHighImpactSkills?.length > 0 && (
                  <div>
                    <h3 style={{ fontSize: '1.2rem', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}><AlertTriangle className="w-5 h-5" style={{ color: '#ef4444' }} /> Critical Missing Skills</h3>
                    <ul style={{ display: 'flex', flexDirection: 'column', gap: '12px', listStyle: 'none', padding: 0 }}>
                      {m.missingHighImpactSkills.map((gap, i) => (
                        <li key={i} style={{ padding: '16px', background: 'rgba(239,68,68,0.05)', color: '#b91c1c', borderRadius: '12px', fontSize: '0.95rem' }}>
                          {typeof gap === 'string' ? formatText(gap) : (
                            <>
                              <div style={{ fontWeight: 700, marginBottom: '4px' }}>{gap.skill}</div>
                              <div style={{ opacity: 0.9, fontSize: '0.9rem' }}>{formatText(gap.impact)}</div>
                            </>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {m.suggestedProjects?.length > 0 && (
                  <div>
                    <h3 style={{ fontSize: '1.2rem', marginBottom: '16px' }}>Suggested High-Impact Projects</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                      {m.suggestedProjects.map((proj, i) => (
                        <div key={i} style={{ padding: '16px', background: '#f8fafc', borderRadius: '12px', border: '1px solid var(--card-border)' }}>
                          {typeof proj === 'string' ? formatText(proj) : (
                            <>
                              <div style={{ fontWeight: 700, marginBottom: '8px', color: 'var(--accent-primary)' }}>{proj.title}</div>
                              <div style={{ fontSize: '0.9rem', marginBottom: '8px', lineHeight: 1.4 }}>{formatText(proj.description)}</div>
                              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                                {proj.technologies?.map((tech, j) => (
                                  <span key={j} style={{ padding: '2px 8px', background: '#e2e8f0', borderRadius: '4px', fontSize: '0.75rem' }}>{tech}</span>
                                ))}
                              </div>
                            </>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {m.seniorityGaps?.length > 0 && (
                  <div>
                    <h3 style={{ fontSize: '1.2rem', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}><AlertTriangle className="w-5 h-5" style={{ color: '#f59e0b' }} /> Seniority Gaps</h3>
                    <ul style={{ display: 'flex', flexDirection: 'column', gap: '12px', listStyle: 'none', padding: 0 }}>
                      {m.seniorityGaps.map((gap, i) => (
                        <li key={i} style={{ padding: '16px', background: 'rgba(245,158,11,0.05)', color: '#b45309', borderRadius: '12px', fontSize: '0.95rem' }}>{formatText(gap)}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {m.rolePositioning && (
                  <div style={{ padding: '24px', background: '#f8fafc', borderRadius: '16px' }}>
                    <h3 style={{ fontSize: '1.1rem', marginBottom: '8px' }}>Role Positioning</h3>
                    <p style={{ fontSize: '0.95rem', lineHeight: 1.5 }}>{formatText(m.rolePositioning)}</p>
                  </div>
                )}

                {m.prioritizedRecommendations?.length > 0 && (
                  <div>
                    <h3 style={{ fontSize: '1.2rem', marginBottom: '16px' }}>Actionable Recommendations</h3>
                    <ul style={{ display: 'flex', flexDirection: 'column', gap: '12px', paddingLeft: '20px' }}>
                      {m.prioritizedRecommendations.map((rec, i) => (
                        <li key={i} style={{ fontSize: '0.95rem', lineHeight: 1.5, marginBottom: '8px' }}>{formatText(rec)}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {m.resumeEnhancements?.length > 0 && (
                  <div style={{ padding: '24px', background: 'rgba(249, 115, 22, 0.05)', border: '1px solid rgba(249, 115, 22, 0.2)', borderRadius: '16px' }}>
                    <h3 style={{ fontSize: '1.2rem', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <Award className="w-5 h-5" style={{ color: 'var(--accent-primary)' }} />
                      Resume Writing Enhancements
                    </h3>
                    <ul style={{ display: 'flex', flexDirection: 'column', gap: '16px', listStyle: 'none', padding: 0 }}>
                      {m.resumeEnhancements.map((enh, i) => (
                        <li key={i} style={{ borderLeft: '3px solid var(--accent-primary)', paddingLeft: '16px' }}>
                          <div style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--accent-primary)', textTransform: 'uppercase', marginBottom: '4px' }}>{enh.section}</div>
                          <div style={{ fontSize: '0.95rem', lineHeight: 1.5 }}>{formatText(enh.suggestion)}</div>
                        </li>
                      ))}
                    </ul>
                    <p style={{ marginTop: '20px', fontSize: '0.85rem', color: 'var(--text-secondary)', fontStyle: 'italic' }}>
                      Note: These changes have been automatically incorporated into the downloadable "Recreated Resume" available above.
                    </p>
                  </div>
                )}

                {m.finalHiringReadinessSummary && (
                  <div style={{ padding: '24px', background: 'rgba(59, 130, 246, 0.05)', border: '1px solid rgba(59, 130, 246, 0.2)', borderRadius: '16px' }}>
                    <h3 style={{ fontSize: '1.1rem', marginBottom: '8px', color: '#1d4ed8' }}>Hiring Readiness Summary</h3>
                    <p style={{ fontSize: '0.95rem', lineHeight: 1.5, color: '#1e3a8a' }}>{formatText(m.finalHiringReadinessSummary)}</p>
                  </div>
                )}

              </div>
              {!isPro && (
                <div style={{ position: 'absolute', top: '10%', left: 0, right: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', zIndex: 10 }}>
                  <div style={{ background: '#fff', padding: '32px', borderRadius: '16px', boxShadow: '0 10px 25px rgba(0,0,0,0.1)', textAlign: 'center', maxWidth: '400px', border: '1px solid var(--card-border)' }}>
                    <h3 style={{ fontSize: '1.25rem', marginBottom: '8px', color: 'var(--text-primary)' }}>Unlock Deep Market Insights</h3>
                    <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '24px' }}>Choose a plan to get your full executive summary, skill gap analysis, and roadmap.</p>
                    
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', width: '100%' }}>
                      <button onClick={() => handleWaitlist('basic')} disabled={loadingWaitlist} style={{ width: '100%', padding: '16px', borderRadius: '12px', background: '#fff', color: 'var(--text-primary)', fontWeight: 600, border: '1px solid var(--card-border)', cursor: 'pointer', textAlign: 'left', transition: 'all 0.2s' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                          <span>Basic Plan</span>
                          <span style={{ color: 'var(--accent-primary)' }}>₹99</span>
                        </div>
                        <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 400 }}>1 Detailed Resume Analysis</div>
                      </button>

                      <button onClick={() => handleWaitlist('premium')} disabled={loadingWaitlist} style={{ width: '100%', padding: '16px', borderRadius: '12px', background: 'var(--accent-primary)', color: '#fff', fontWeight: 600, border: 'none', cursor: 'pointer', textAlign: 'left', transition: 'all 0.2s', boxShadow: '0 4px 12px rgba(234,88,12,0.2)' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                          <span>Premium Plan</span>
                          <span>₹299</span>
                        </div>
                        <div style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.8)', fontWeight: 400 }}>Unlimited Analyses + Enhanced Recreated Resume</div>
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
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

export const RoadmapView = () => {
  const [resumes, setResumes] = useState([]);
  const [expandedResume, setExpandedResume] = useState(null);
  const [selectedSkills, setSelectedSkills] = useState([]);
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

  const toggleSkillSelection = (skill) => {
    if (selectedSkills.includes(skill)) {
      setSelectedSkills(selectedSkills.filter(s => s !== skill));
    } else if (selectedSkills.length < 3) {
      setSelectedSkills([...selectedSkills, skill]);
    } else {
      alert("You can only select up to 3 courses for this weekend's test.");
    }
  };

  const getCalendarLink = () => {
    const today = new Date();
    // Calculate next Saturday
    const nextSaturday = new Date(today);
    nextSaturday.setDate(today.getDate() + (6 - today.getDay() + 7) % 7);
    nextSaturday.setHours(10, 0, 0); // 10 AM

    const endTime = new Date(nextSaturday);
    endTime.setHours(12, 0, 0); // 12 PM

    const formatGCalDate = (date) => date.toISOString().replace(/-|:|\.\d\d\d/g, "");
    
    const text = encodeURIComponent(`Playtree Weekend Test: ${selectedSkills.join(', ')}`);
    const dates = `${formatGCalDate(nextSaturday)}/${formatGCalDate(endTime)}`;
    const details = encodeURIComponent(`Weekend assessment for your selected tracks: ${selectedSkills.join(', ')}. Prepare well!`);
    
    return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${text}&dates=${dates}&details=${details}&sf=true&output=xml`;
  };

  return (
    <div>
      <h2 style={{ fontSize: '1.5rem', marginBottom: '8px', textTransform: 'capitalize' }}>Your Dream Career Roadmap</h2>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '32px' }}>Select 3 priority skills to prepare for your weekend assessment.</p>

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
                <div style={{ padding: '24px', borderTop: '1px solid var(--card-border)', background: '#fafafa' }}>
                  
                  {selectedSkills.length > 0 && (
                    <div style={{ marginBottom: '32px', padding: '24px', background: 'rgba(59, 130, 246, 0.05)', borderRadius: '16px', border: '1px solid rgba(59, 130, 246, 0.1)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div>
                        <h4 style={{ color: '#1e40af', marginBottom: '4px' }}>Weekend Assessment Ready!</h4>
                        <p style={{ fontSize: '0.85rem', color: '#3b82f6' }}>You have selected {selectedSkills.length}/3 courses. Test scheduled for this Saturday.</p>
                      </div>
                      <a 
                        href={getCalendarLink()} 
                        target="_blank" 
                        rel="noreferrer"
                        style={{ padding: '10px 20px', borderRadius: '8px', background: '#fff', color: '#1e40af', border: '1px solid #1e40af', fontSize: '0.9rem', fontWeight: 600, textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '8px' }}
                      >
                        <Calendar className="w-4 h-4" /> Add to Google Calendar
                      </a>
                    </div>
                  )}

                  {(!resume.skillComparison || resume.skillComparison.length === 0) ? (
                    <p style={{ color: 'var(--text-secondary)', fontStyle: 'italic' }}>No skills mapped for this role yet.</p>
                  ) : (() => {
                    const workedOn = resume.skillComparison.filter(s => s.present);
                    const toBeStudied = resume.skillComparison.filter(s => !s.present);
                    
                    return (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '40px', position: 'relative' }}>
                        {/* Mastered Section */}
                        {workedOn.length > 0 && (
                          <div style={{ position: 'relative' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
                              <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#10b981', boxShadow: '0 0 0 4px rgba(16, 185, 129, 0.1)' }} />
                              <h4 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#047857' }}>Mastered Skills</h4>
                            </div>
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '12px', paddingLeft: '24px' }}>
                              {workedOn.map((item, idx) => (
                                <div key={idx} style={{ padding: '16px', background: '#fff', border: '1px solid #d1fae5', borderRadius: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', boxShadow: '0 2px 4px rgba(0,0,0,0.02)' }}>
                                  <span style={{ fontWeight: 600, color: '#065f46' }}>{item.skill}</span>
                                  <CheckCircle className="w-5 h-5" style={{ color: '#10b981' }} />
                                </div>
                              ))}
                            </div>
                            {toBeStudied.length > 0 && (
                              <div style={{ position: 'absolute', left: '5px', top: '24px', bottom: '-40px', width: '2px', background: 'linear-gradient(to bottom, #10b981, #ef4444)', zIndex: 0 }} />
                            )}
                          </div>
                        )}

                        {/* To Study Section */}
                        {toBeStudied.length > 0 && (
                          <div style={{ position: 'relative' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
                              <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#ef4444', boxShadow: '0 0 0 4px rgba(239, 68, 68, 0.1)' }} />
                              <h4 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#b91c1c' }}>Learning Path (Select 3 for Weekend Test)</h4>
                            </div>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', paddingLeft: '24px' }}>
                              {toBeStudied.map((item, idx) => {
                                const isSelected = selectedSkills.includes(item.skill);
                                return (
                                  <div 
                                    key={idx} 
                                    onClick={() => toggleSkillSelection(item.skill)}
                                    style={{ 
                                      padding: '20px', 
                                      background: '#fff', 
                                      border: `2px solid ${isSelected ? 'var(--accent-primary)' : '#fee2e2'}`, 
                                      borderRadius: '16px', 
                                      display: 'flex', 
                                      justifyContent: 'space-between', 
                                      alignItems: 'center',
                                      boxShadow: isSelected ? '0 10px 15px -3px rgba(234, 88, 12, 0.1)' : '0 4px 6px -1px rgba(0, 0, 0, 0.05)',
                                      cursor: 'pointer',
                                      transition: 'all 0.2s'
                                    }}
                                  >
                                    <div>
                                      <div style={{ fontWeight: 700, fontSize: '1.05rem', color: isSelected ? 'var(--accent-primary)' : '#991b1b', marginBottom: '4px' }}>{item.skill}</div>
                                      <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Highly recommended for {resume.targetRole}</div>
                                    </div>
                                    <div style={{ 
                                      width: '24px', 
                                      height: '24px', 
                                      borderRadius: '50%', 
                                      border: '2px solid var(--accent-primary)',
                                      background: isSelected ? 'var(--accent-primary)' : 'transparent',
                                      display: 'flex',
                                      alignItems: 'center',
                                      justifyContent: 'center',
                                      color: '#fff'
                                    }}>
                                      {isSelected && <CheckCircle className="w-4 h-4" />}
                                    </div>
                                  </div>
                                );
                              })}
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })()}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export function Dashboard() {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('user');
    return saved ? JSON.parse(saved) : null;
  });
  const navigate = useNavigate();
  const location = useLocation();
  const activeTab = location.pathname.split('/').pop() || 'overview';
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/login');
      return;
    }

    const fetchProfile = async () => {
      try {
        const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5001';
        const res = await fetch(`${API_URL}/api/auth/profile`, {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        const data = await res.json();
        if (res.ok) {
          const updatedUser = { ...user, ...data };
          localStorage.setItem('user', JSON.stringify(updatedUser));
          setUser(updatedUser);
        }
      } catch (err) {
        console.error("Failed to sync profile:", err);
      }
    };
    fetchProfile();
  }, [navigate]);

  const [loadingWaitlist, setLoadingWaitlist] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/');
  };

  const handleWaitlist = async (plan = 'basic') => {
    try {
      setLoadingWaitlist(true);
      const token = localStorage.getItem('token');
      const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5001';

      const orderRes = await fetch(`${API_URL}/api/payment/create-order`, {
        method: 'POST',
        headers: { 
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ amount: plan === 'premium' ? 299 : 99 })
      });
      const order = await orderRes.json();
      if (!orderRes.ok) throw new Error(order.message);

      const options = {
        key: import.meta.env.VITE_RZP_KEY_ID || 'rzp_live_Sm3WrloDwRzmM8',
        amount: order.amount,
        currency: order.currency,
        name: "Playtree",
        description: plan === 'premium' ? "Premium Plan (Multiple Resumes + Enhanced)" : "Basic Plan (1 Resume Analysis)",
        order_id: order.id,
        handler: async function (response) {
          const verifyRes = await fetch(`${API_URL}/api/payment/verify`, {
            method: 'POST',
            headers: {
              'Authorization': `Bearer ${token}`,
              'Content-Type': 'application/json'
            },
            body: JSON.stringify({ ...response, plan })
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
    { id: 'overview', path: '/dashboard/overview', label: 'Overview', icon: <LayoutDashboard className="w-5 h-5" /> },
    { id: 'resumes', path: '/dashboard/resumes', label: 'My Resumes', icon: <FileText className="w-5 h-5" /> },
    { id: 'roadmaps', path: '/dashboard/roadmaps', label: 'Roadmaps', icon: <Map className="w-5 h-5" /> },
    { id: 'assessments', path: '/dashboard/assessments', label: 'Assessments', icon: <Award className="w-5 h-5" /> },
    { id: 'settings', path: '/dashboard/settings', label: 'Settings', icon: <Settings className="w-5 h-5" /> },
  ];

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: 'var(--bg-color)', position: 'relative' }}>
      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div 
          onClick={() => setSidebarOpen(false)}
          style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.3)', zIndex: 40, backdropFilter: 'blur(2px)' }} 
        />
      )}

      {/* Mobile Toggle Button */}
      <button 
        onClick={() => setSidebarOpen(!sidebarOpen)}
        style={{ 
          position: 'fixed', 
          bottom: '24px', 
          right: '24px', 
          width: '56px', 
          height: '56px', 
          borderRadius: '50%', 
          background: 'var(--accent-primary)', 
          color: '#fff', 
          border: 'none', 
          boxShadow: '0 4px 12px rgba(234,88,12,0.4)', 
          zIndex: 60,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          // Hide on desktop
          '@media (min-width: 1024px)': { display: 'none' } 
        }}
        className="mobile-toggle"
      >
        {sidebarOpen ? <XCircle /> : <LayoutDashboard />}
      </button>

      <aside style={{ 
        width: '260px', 
        background: '#fff', 
        borderRight: '1px solid var(--card-border)', 
        display: 'flex', 
        flexDirection: 'column', 
        padding: '24px 0', 
        position: 'fixed', 
        top: 0, 
        left: 0,
        height: '100vh',
        zIndex: 50,
        transition: 'transform 0.3s ease',
        transform: sidebarOpen ? 'translateX(0)' : 'translateX(-100%)',
        // Desktop override
        '--desktop-transform': 'translateX(0)',
      }} className="sidebar">
        <div style={{ padding: '0 24px', display: 'flex', alignItems: 'center', marginBottom: '40px' }}>
          <img src={logoUrl} alt="Playtree Logo" style={{ height: '40px', width: 'auto', transform: 'scale(1.8)', transformOrigin: 'left center' }} />
        </div>

        <nav style={{ flex: 1, padding: '0 12px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
          {tabs.map((tab) => (
            <Link
              key={tab.id}
              to={tab.path}
              onClick={() => setSidebarOpen(false)}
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
                cursor: 'pointer',
                textDecoration: 'none'
              }}
            >
              {tab.icon}
              {tab.label}
            </Link>
          ))}
        </nav>

        <div style={{ padding: '0 12px', marginTop: 'auto' }}>
          {!user?.isPro && !user?.isOnWaitlist && (
            <div style={{ background: 'linear-gradient(135deg, #f59e0b, #ea580c)', padding: '16px', borderRadius: '12px', color: '#fff', marginBottom: '16px' }}>
              <h4 style={{ fontWeight: 700, marginBottom: '8px', fontSize: '0.95rem' }}>Premium is Coming!</h4>
              <p style={{ fontSize: '0.8rem', marginBottom: '12px', opacity: 0.9 }}>Upgrade for $1 lifetime access (first 100 users).</p>
              <button disabled={loadingWaitlist} onClick={handleWaitlist} style={{ width: '100%', padding: '8px', borderRadius: '6px', background: '#fff', color: '#ea580c', border: 'none', fontWeight: 700, cursor: 'pointer', fontSize: '0.85rem' }}>
                {loadingWaitlist ? 'Processing...' : 'Upgrade to Premium (₹99)'}
              </button>
            </div>
          )}
          {user?.isOnWaitlist && (
            <div style={{ background: 'rgba(16, 185, 129, 0.1)', border: '1px solid #10b981', padding: '16px', borderRadius: '12px', color: '#047857', marginBottom: '16px' }}>
              <h4 style={{ fontWeight: 700, marginBottom: '8px', fontSize: '0.95rem', display: 'flex', alignItems: 'center', gap: '6px' }}><CheckCircle className="w-4 h-4" /> Waitlist Joined!</h4>
              <p style={{ fontSize: '0.8rem', lineHeight: 1.4 }}>Thank you! As an early adopter, you have secured lifetime access for just $1!</p>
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

      <main style={{ 
        flex: 1, 
        padding: '24px', 
        marginLeft: '0',
        transition: 'margin 0.3s ease',
        // Desktop override: marginLeft: '260px'
      }} className="main-content">
        <header style={{ marginBottom: '32px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <h1 style={{ fontSize: '1.75rem', textTransform: 'capitalize', marginBottom: '4px', fontWeight: 800 }}>
              {tabs.find(t => t.id === activeTab)?.label || 'Dashboard'}
            </h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
              {activeTab === 'overview' ? 'Track your goals and continue your journey.' :
                activeTab === 'resumes' ? 'Upload a resume to begin a new analysis.' :
                  'Manage your career assets and settings.'}
            </p>
          </div>
        </header>

        <Outlet context={{ isPro: user?.isPro, handleWaitlist, loadingWaitlist }} />
      </main>

      <style>{`
        @media (min-width: 1024px) {
          .sidebar { transform: translateX(0) !important; }
          .main-content { margin-left: 260px !important; padding: 40px !important; }
          .mobile-toggle { display: none !important; }
        }
        @media (max-width: 1023px) {
          .main-content { padding: 20px !important; padding-bottom: 100px !important; }
        }
      `}</style>
    </div>
  );
}

export default Dashboard;
