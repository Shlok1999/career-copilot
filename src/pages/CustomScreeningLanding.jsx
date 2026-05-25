import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { FileText, CheckCircle, Sparkles, ShieldCheck, AlertTriangle, User, Mail, Upload } from 'lucide-react';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5001';

const inputStyle = {
    width: '100%',
    padding: '13px 16px 13px 42px',
    borderRadius: '12px',
    border: '1.5px solid #e0d9cf',
    background: '#faf8f5',
    fontSize: '0.95rem',
    boxSizing: 'border-box',
    outline: 'none',
    fontFamily: "'Inter', sans-serif",
    color: '#1e1e10',
    transition: 'border-color 0.2s ease'
};

const labelStyle = {
    display: 'block',
    fontSize: '0.78rem',
    fontWeight: 700,
    color: '#4a4947',
    marginBottom: '6px',
    textTransform: 'uppercase',
    letterSpacing: '0.06em'
};

const CustomScreeningLanding = () => {
    const { screeningUrlId } = useParams();

    // Job data
    const [job, setJob] = useState(null);
    const [loadingJob, setLoadingJob] = useState(true);
    const [jobError, setJobError] = useState('');

    // Form state
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [file, setFile] = useState(null);
    const [formError, setFormError] = useState('');

    // Submission state
    const [submitting, setSubmitting] = useState(false);
    const [submitted, setSubmitted] = useState(false);
    const [isShortlisted, setIsShortlisted] = useState(false);
    const [submitPhase, setSubmitPhase] = useState(''); // 'analysing' | 'saving'

    useEffect(() => {
        fetchJobDetails();
    }, [screeningUrlId]);

    const fetchJobDetails = async () => {
        try {
            const res = await fetch(`${API_URL}/api/companies/careers/${screeningUrlId}`);
            const data = await res.json();
            if (res.ok) {
                setJob(data);
            } else {
                setJobError(data.message || 'This screening pipeline could not be found.');
            }
        } catch (err) {
            console.error('Failed to load job details:', err);
            setJobError('Failed to load job details. Please check your connection and refresh.');
        } finally {
            setLoadingJob(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setFormError('');

        // Client-side validation
        if (!name.trim()) return setFormError('Please enter your full name.');
        if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
            return setFormError('Please enter a valid email address.');
        }
        if (!file) return setFormError('Please select your resume PDF to upload.');

        setSubmitting(true);
        setSubmitPhase('analysing');

        try {
            const formData = new FormData();
            formData.append('name', name.trim());
            formData.append('email', email.trim().toLowerCase());
            formData.append('resume', file);

            setSubmitPhase('saving');

            const res = await fetch(`${API_URL}/api/companies/careers/${screeningUrlId}`, {
                method: 'POST',
                body: formData  // No Content-Type header — browser sets multipart boundary automatically
            });

            const data = await res.json();

            if (!res.ok) {
                setFormError(data.message || 'Something went wrong. Please try again.');
                return;
            }

            setIsShortlisted(data.isShortlisted === true);
            setSubmitted(true);
        } catch (err) {
            console.error('Application submission error:', err);
            setFormError('Network error. Please check your connection and try again.');
        } finally {
            setSubmitting(false);
            setSubmitPhase('');
        }
    };

    // ── Loading ────────────────────────────────────────────────────────────────
    if (loadingJob) {
        return (
            <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#fcfaf7' }}>
                <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
                <div style={{ textAlign: 'center' }}>
                    <div style={{ width: '44px', height: '44px', border: '3px solid #e0d9cf', borderTop: '3px solid #bf4624', borderRadius: '50%', margin: '0 auto 16px auto', animation: 'spin 0.8s linear infinite' }} />
                    <p style={{ fontWeight: 600, color: '#bf4624', fontSize: '0.95rem', margin: 0 }}>Loading Screening Portal...</p>
                </div>
            </div>
        );
    }

    // ── Job Not Found ──────────────────────────────────────────────────────────
    if (jobError) {
        return (
            <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#fcfaf7', padding: '24px' }}>
                <div style={{ background: '#fff', padding: '40px', borderRadius: '20px', border: '1px solid #e0d9cf', maxWidth: '420px', textAlign: 'center', boxShadow: '0 4px 20px rgba(0,0,0,0.04)' }}>
                    <AlertTriangle size={48} style={{ color: '#ef4444', marginBottom: '16px' }} />
                    <h3 style={{ margin: '0 0 10px 0', fontSize: '1.3rem', fontWeight: 800, color: '#1e1e10' }}>Pipeline Not Found</h3>
                    <p style={{ margin: 0, color: '#6b6a67', fontSize: '0.95rem', lineHeight: 1.6 }}>{jobError}</p>
                </div>
            </div>
        );
    }

    const companyName = job?.company?.companyName || 'the Company';
    const jobLocation = job?.company?.location || 'Remote';

    // ── SUCCESS SCREEN ─────────────────────────────────────────────────────────
    if (submitted) {
        return (
            <div style={{ minHeight: '100vh', background: '#fcfaf7', fontFamily: "'Inter', sans-serif", display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px 24px', boxSizing: 'border-box' }}>
                <div style={{ background: '#fff', border: '1px solid #e0d9cf', borderRadius: '24px', padding: '56px 48px', maxWidth: '520px', width: '100%', textAlign: 'center', boxShadow: '0 4px 24px rgba(0,0,0,0.04)' }}>
                    {isShortlisted ? (
                        <>
                            <div style={{ width: '80px', height: '80px', background: '#dcfce7', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 28px auto' }}>
                                <ShieldCheck size={40} style={{ color: '#16a34a' }} />
                            </div>
                            <h2 style={{ fontSize: '1.9rem', fontWeight: 800, color: '#16a34a', margin: '0 0 16px 0', lineHeight: 1.2 }}>
                                Screened Successfully!
                            </h2>
                            <div style={{ background: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: '16px', padding: '20px 24px', marginBottom: '12px' }}>
                                <p style={{ margin: 0, color: '#15803d', fontSize: '1.05rem', fontWeight: 700, lineHeight: 1.55 }}>
                                    🎉 Your application has been selected for the next round of interview.
                                </p>
                            </div>
                            <p style={{ color: '#6b6a67', fontSize: '0.92rem', margin: '12px 0 0 0', lineHeight: 1.6 }}>
                                Recruiters will get back to you soon. Keep an eye on <strong>{email}</strong>.
                            </p>
                        </>
                    ) : (
                        <>
                            <div style={{ width: '80px', height: '80px', background: 'rgba(191,70,36,0.1)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 28px auto' }}>
                                <CheckCircle size={40} style={{ color: '#bf4624' }} />
                            </div>
                            <h2 style={{ fontSize: '1.9rem', fontWeight: 800, color: '#1e1e10', margin: '0 0 14px 0', lineHeight: 1.2 }}>
                                Application Submitted!
                            </h2>
                            <p style={{ color: '#6b6a67', fontSize: '0.97rem', lineHeight: 1.7, margin: '0 0 8px 0' }}>
                                Thank you, <strong style={{ color: '#1e1e10' }}>{name}</strong>! Your profile has been received by <strong style={{ color: '#1e1e10' }}>{companyName}</strong>.
                            </p>
                            <p style={{ color: '#9c9b98', fontSize: '0.88rem', lineHeight: 1.6, margin: 0 }}>
                                The recruiting team will review your qualifications and reach out if your profile matches their requirements.
                            </p>
                        </>
                    )}
                </div>
            </div>
        );
    }

    // ── MAIN FORM ──────────────────────────────────────────────────────────────
    return (
        <div style={{ minHeight: '100vh', background: '#fcfaf7', fontFamily: "'Inter', sans-serif", padding: '40px 24px', boxSizing: 'border-box' }}>
            <style>{`
                @keyframes spin { to { transform: rotate(360deg); } }
                .screen-input:focus { border-color: #bf4624 !important; background: #fff !important; }
            `}</style>
            <div style={{ maxWidth: '1040px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '28px' }}>

                {/* ── Job Header ── */}
                <div style={{ background: '#fff', border: '1px solid #e0d9cf', borderRadius: '24px', padding: '36px 40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', boxShadow: '0 2px 12px rgba(0,0,0,0.03)', flexWrap: 'wrap', gap: '20px' }}>
                    <div>
                        <span style={{ fontSize: '0.78rem', fontWeight: 700, color: '#6b6a67', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                            Careers at {companyName}
                        </span>
                        <h1 style={{ margin: '8px 0 10px 0', fontSize: '2.1rem', fontWeight: 800, color: '#bf4624', lineHeight: 1.15 }}>
                            {job.title}
                        </h1>
                        <p style={{ margin: 0, color: '#6b6a67', fontWeight: 600, fontSize: '0.92rem' }}>
                            📍 {jobLocation}
                        </p>
                    </div>
                    <div style={{ background: 'rgba(191, 70, 36, 0.08)', padding: '20px 28px', borderRadius: '18px', textAlign: 'center', flexShrink: 0 }}>
                        <Sparkles size={28} style={{ color: '#bf4624', display: 'block', margin: '0 auto 8px auto' }} />
                        <span style={{ fontSize: '0.78rem', fontWeight: 800, color: '#bf4624', display: 'block', letterSpacing: '0.05em', textTransform: 'uppercase' }}>
                            AI Resume Screening
                        </span>
                    </div>
                </div>

                {/* ── Two Column Grid ── */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '28px', alignItems: 'flex-start' }}>

                    {/* ── LEFT: Application Form ── */}
                    <div style={{ background: '#fff', border: '1px solid #e0d9cf', borderRadius: '24px', padding: '40px', boxShadow: '0 2px 12px rgba(0,0,0,0.03)' }}>
                        <h2 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#1e1e10', margin: '0 0 6px 0' }}>
                            Apply for this Role
                        </h2>
                        <p style={{ color: '#6b6a67', fontSize: '0.88rem', lineHeight: 1.6, margin: '0 0 28px 0' }}>
                            No account needed. Fill in your details, upload your resume, and our AI will instantly evaluate your fit.
                        </p>

                        {/* Inline Error */}
                        {formError && (
                            <div style={{ background: '#fef2f2', border: '1px solid #fecaca', borderRadius: '12px', padding: '12px 16px', marginBottom: '20px', display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                                <AlertTriangle size={17} style={{ color: '#ef4444', flexShrink: 0, marginTop: '2px' }} />
                                <span style={{ fontSize: '0.87rem', color: '#b91c1c', fontWeight: 600, lineHeight: 1.45 }}>{formError}</span>
                            </div>
                        )}

                        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>

                            {/* Full Name */}
                            <div>
                                <label style={labelStyle}>
                                    Full Name <span style={{ color: '#ef4444' }}>*</span>
                                </label>
                                <div style={{ position: 'relative' }}>
                                    <User size={16} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: '#c4c2bf', pointerEvents: 'none' }} />
                                    <input
                                        className="screen-input"
                                        type="text"
                                        placeholder="e.g. Rahul Sharma"
                                        value={name}
                                        onChange={(e) => { setName(e.target.value); setFormError(''); }}
                                        disabled={submitting}
                                        style={inputStyle}
                                    />
                                </div>
                            </div>

                            {/* Email */}
                            <div>
                                <label style={labelStyle}>
                                    Email Address <span style={{ color: '#ef4444' }}>*</span>
                                </label>
                                <div style={{ position: 'relative' }}>
                                    <Mail size={16} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: '#c4c2bf', pointerEvents: 'none' }} />
                                    <input
                                        className="screen-input"
                                        type="email"
                                        placeholder="e.g. rahul@example.com"
                                        value={email}
                                        onChange={(e) => { setEmail(e.target.value); setFormError(''); }}
                                        disabled={submitting}
                                        style={inputStyle}
                                    />
                                </div>
                            </div>

                            {/* Resume Upload */}
                            <div>
                                <label style={labelStyle}>
                                    Resume / CV (PDF) <span style={{ color: '#ef4444' }}>*</span>
                                </label>
                                <label style={{
                                    display: 'flex',
                                    flexDirection: 'column',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    gap: '10px',
                                    border: `2px dashed ${file ? '#bf4624' : '#e0d9cf'}`,
                                    padding: '28px 20px',
                                    borderRadius: '16px',
                                    background: file ? 'rgba(191,70,36,0.03)' : '#faf8f5',
                                    cursor: submitting ? 'not-allowed' : 'pointer',
                                    transition: 'all 0.2s ease',
                                    textAlign: 'center'
                                }}>
                                    {file ? (
                                        <>
                                            <FileText size={28} style={{ color: '#bf4624' }} />
                                            <div>
                                                <p style={{ margin: 0, fontWeight: 700, color: '#bf4624', fontSize: '0.9rem' }}>✓ {file.name}</p>
                                                <p style={{ margin: '4px 0 0 0', fontSize: '0.78rem', color: '#9c9b98' }}>Click to change file</p>
                                            </div>
                                        </>
                                    ) : (
                                        <>
                                            <Upload size={28} style={{ color: '#c4c2bf' }} />
                                            <div>
                                                <p style={{ margin: 0, color: '#6b6a67', fontSize: '0.9rem', fontWeight: 600 }}>Click to upload your resume</p>
                                                <p style={{ margin: '4px 0 0 0', fontSize: '0.78rem', color: '#9c9b98' }}>PDF format only · Max 5MB</p>
                                            </div>
                                        </>
                                    )}
                                    <input
                                        type="file"
                                        accept="application/pdf"
                                        disabled={submitting}
                                        onChange={(e) => { setFile(e.target.files[0]); setFormError(''); }}
                                        style={{ display: 'none' }}
                                    />
                                </label>
                            </div>

                            {/* Submit Button */}
                            <button
                                type="submit"
                                disabled={submitting}
                                style={{
                                    padding: '16px 24px',
                                    borderRadius: '14px',
                                    border: 'none',
                                    cursor: submitting ? 'not-allowed' : 'pointer',
                                    fontWeight: 800,
                                    fontSize: '0.97rem',
                                    background: submitting ? '#d4a898' : '#bf4624',
                                    color: '#fff',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    gap: '10px',
                                    boxShadow: submitting ? 'none' : '0 4px 16px rgba(191,70,36,0.25)',
                                    transition: 'all 0.2s ease',
                                    width: '100%'
                                }}
                            >
                                {submitting ? (
                                    <>
                                        <div style={{ width: '18px', height: '18px', border: '2px solid rgba(255,255,255,0.3)', borderTop: '2px solid #fff', borderRadius: '50%', animation: 'spin 0.8s linear infinite', flexShrink: 0 }} />
                                        {submitPhase === 'analysing' ? 'Analysing Resume with AI...' : 'Submitting to Recruiter...'}
                                    </>
                                ) : 'Submit Application →'}
                            </button>

                            <p style={{ margin: 0, fontSize: '0.78rem', color: '#9c9b98', textAlign: 'center', lineHeight: 1.5 }}>
                                Your resume is processed by AI to match against this role's requirements. No account required.
                            </p>
                        </form>
                    </div>

                    {/* ── RIGHT: Job Info ── */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>

                        <div style={{ background: '#fff', border: '1px solid #e0d9cf', borderRadius: '20px', padding: '28px 32px', boxShadow: '0 2px 12px rgba(0,0,0,0.03)' }}>
                            <h3 style={{ fontSize: '1rem', fontWeight: 800, color: '#1e1e10', margin: '0 0 14px 0' }}>About this Role</h3>
                            <p style={{ margin: 0, color: '#6b6a67', fontSize: '0.9rem', lineHeight: 1.7, whiteSpace: 'pre-line' }}>
                                {job.description}
                            </p>
                        </div>

                        {job.requiredSkills?.length > 0 && (
                            <div style={{ background: '#fff', border: '1px solid #e0d9cf', borderRadius: '20px', padding: '28px 32px', boxShadow: '0 2px 12px rgba(0,0,0,0.03)' }}>
                                <h3 style={{ fontSize: '1rem', fontWeight: 800, color: '#1e1e10', margin: '0 0 14px 0' }}>Required Skills</h3>
                                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                                    {job.requiredSkills.map((s, idx) => (
                                        <span key={idx} style={{
                                            padding: '5px 12px',
                                            borderRadius: '8px',
                                            background: '#faf8f5',
                                            border: '1px solid #e0d9cf',
                                            fontSize: '0.8rem',
                                            color: '#bf4624',
                                            fontWeight: 700
                                        }}>{s}</span>
                                    ))}
                                </div>
                            </div>
                        )}

                        <div style={{ background: 'rgba(191,70,36,0.04)', border: '1px solid rgba(191,70,36,0.15)', borderRadius: '16px', padding: '20px 24px' }}>
                            <p style={{ margin: 0, fontSize: '0.83rem', color: '#7a3818', lineHeight: 1.65 }}>
                                <strong>🤖 How it works:</strong> After you submit, our AI instantly reads your resume and scores it against the job requirements. If you score above 70%, you'll receive a shortlisting email from the recruiting team.
                            </p>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    );
};

export default CustomScreeningLanding;
