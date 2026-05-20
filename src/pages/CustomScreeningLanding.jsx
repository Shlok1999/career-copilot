import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Briefcase, AlertTriangle, FileText, CheckCircle, Award, Sparkles, ChevronRight, Lock, ArrowRight, UserPlus } from 'lucide-react';

const CustomScreeningLanding = () => {
    const { screeningUrlId } = useParams();
    const navigate = useNavigate();

    // Data State
    const [job, setJob] = useState(null);
    const [loadingJob, setLoadingJob] = useState(true);
    const [error, setError] = useState('');

    // Authentication Checks
    const [isUserLoggedIn, setIsUserLoggedIn] = useState(false);
    const [userToken, setUserToken] = useState('');
    const [userName, setUserName] = useState('');
    const [userEmail, setUserEmail] = useState('');

    // Screening Wizard State
    const [step, setStep] = useState(1); // 1: Welcome/Auth, 2: Upload/Match Resume, 3: MCQ Test, 4: Voice Turn, 5: Submit & Success
    const [file, setFile] = useState(null);
    const [uploadingResume, setUploadingResume] = useState(false);
    const [resumeData, setResumeData] = useState(null);
    
    // MCQ State
    const [mcqQuestions, setMcqQuestions] = useState([]);
    const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
    const [selectedAnswers, setSelectedAnswers] = useState({});
    const [mcqLoading, setMcqLoading] = useState(false);
    const [mcqScore, setMcqScore] = useState(null);

    // Voice Interview State
    const [interviewQuestion, setInterviewQuestion] = useState('');
    const [interviewAnswer, setInterviewAnswer] = useState('');
    const [interviewLoading, setInterviewLoading] = useState(false);
    const [interviewSessionId, setInterviewSessionId] = useState(null);
    const [interviewTurnCompleted, setInterviewTurnCompleted] = useState(false);

    // Final Submission State
    const [submittingApp, setSubmittingApp] = useState(false);

    useEffect(() => {
        fetchJobDetails();
        checkUserAuth();
    }, [screeningUrlId]);

    const checkUserAuth = () => {
        const token = localStorage.getItem('token');
        const name = localStorage.getItem('userName');
        const email = localStorage.getItem('userEmail');
        
        if (token) {
            setIsUserLoggedIn(true);
            setUserToken(token);
            setUserName(name || 'Applicant');
            setUserEmail(email || '');
            setStep(2); // Auto advance to resume step if logged in
        }
    };

    const fetchJobDetails = async () => {
        try {
            const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5001';
            const res = await fetch(`${API_URL}/api/companies/screen/${screeningUrlId}`);
            const data = await res.json();
            if (res.ok) {
                setJob(data);
            } else {
                setError(data.message || 'Job screening pipeline not found.');
            }
        } catch (err) {
            setError('Error loading job details. Please try again.');
        } finally {
            setLoadingJob(false);
        }
    };

    // Step 2: Handle Resume Upload
    const handleResumeUpload = async (e) => {
        e.preventDefault();
        if (!file) return;
        setUploadingResume(true);

        const formData = new FormData();
        formData.append('resume', file);
        formData.append('targetRole', job.title);

        try {
            const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5001';
            const res = await fetch(`${API_URL}/api/resume/upload`, {
                method: 'POST',
                headers: { 'Authorization': `Bearer ${userToken}` },
                body: formData
            });

            const data = await res.json();
            if (res.ok) {
                setResumeData(data);
                // Trigger MCQ generation immediately for the job's skills
                generateMCQs();
            } else {
                alert(data.message || 'Resume upload failed');
            }
        } catch (err) {
            alert('Error uploading resume');
        } finally {
            setUploadingResume(false);
        }
    };

    // Step 3: MCQ generator
    const generateMCQs = async () => {
        setMcqLoading(true);
        try {
            const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5001';
            const res = await fetch(`${API_URL}/api/tests/schedule`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${userToken}`
                },
                body: JSON.stringify({ skills: job.requiredSkills || [] })
            });

            const data = await res.json();
            if (res.ok) {
                setMcqQuestions(data.questions || []);
                setStep(3); // Advance to MCQ
            } else {
                // Fallback: advance step anyway
                setStep(3);
            }
        } catch (err) {
            setStep(3);
        } finally {
            setMcqLoading(false);
        }
    };

    const handleAnswerSelect = (qIdx, optionIdx) => {
        setSelectedAnswers(prev => ({ ...prev, [qIdx]: optionIdx }));
    };

    const submitMCQTest = () => {
        let correctCount = 0;
        mcqQuestions.forEach((q, idx) => {
            if (selectedAnswers[idx] === q.correctAnswer) {
                correctCount++;
            }
        });
        const score = Math.round((correctCount / mcqQuestions.length) * 100);
        setMcqScore(score);
        
        // Fetch Voice Interview Opening Turn
        startVoiceInterview();
    };

    // Step 4: Voice Interview Turn
    const startVoiceInterview = async () => {
        setInterviewLoading(true);
        try {
            const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5001';
            const res = await fetch(`${API_URL}/api/interview/start`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${userToken}`
                },
                body: JSON.stringify({
                    targetRole: job.title,
                    interviewType: 'technical',
                    resumeId: resumeData?._id
                })
            });

            const data = await res.json();
            if (res.ok) {
                setInterviewQuestion(data.question);
                setInterviewSessionId(data.sessionId);
                setStep(4); // Advance to Voice Turn
            } else {
                setStep(4);
            }
        } catch (err) {
            setStep(4);
        } finally {
            setInterviewLoading(false);
        }
    };

    const submitVoiceTurn = async () => {
        if (!interviewAnswer.trim()) return;
        setInterviewLoading(true);
        try {
            const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5001';
            const res = await fetch(`${API_URL}/api/interview/turn`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${userToken}`
                },
                body: JSON.stringify({
                    sessionId: interviewSessionId,
                    candidateAnswer: interviewAnswer
                })
            });

            const data = await res.json();
            if (res.ok) {
                setInterviewTurnCompleted(true);
                // Complete application immediately
                handleFinalApplicationSubmit();
            } else {
                alert(data.message || 'Failed to submit response');
            }
        } catch (err) {
            alert('Error saving interview response');
        } finally {
            setInterviewLoading(false);
        }
    };

    // Step 5: Final Candidate Application Submission
    const handleFinalApplicationSubmit = async () => {
        setSubmittingApp(true);
        try {
            const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5001';
            const res = await fetch(`${API_URL}/api/companies/screen/${screeningUrlId}`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${userToken}`
                },
                body: JSON.stringify({
                    name: userName,
                    email: userEmail,
                    resumeId: resumeData?._id,
                    mcqScore: mcqScore || 0,
                    interviewSessionId
                })
            });

            if (res.ok) {
                setStep(5); // Complete success
            } else {
                const data = await res.json();
                alert(data.message || 'Failed to register submission');
            }
        } catch (err) {
            alert('Submission error');
        } finally {
            setSubmittingApp(false);
        }
    };

    if (loadingJob) {
        return (
            <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#fcfaf7' }}>
                <p style={{ fontWeight: 600, color: '#bf4624' }}>Initializing Screening Portal...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#fcfaf7', padding: '24px' }}>
                <div style={{ background: '#fff', padding: '40px', borderRadius: '16px', border: '1px solid #e0d9cf', maxWidth: '400px', textAlign: 'center' }}>
                    <AlertTriangle className="w-12 h-12 mx-auto" style={{ color: '#ef4444', marginBottom: '16px' }} />
                    <h3 style={{ margin: '0 0 8px 0', fontSize: '1.25rem', fontWeight: 800 }}>Pipeline Deactivated</h3>
                    <p style={{ margin: 0, color: '#6b6a67', fontSize: '0.95rem', lineHeight: 1.5 }}>{error}</p>
                </div>
            </div>
        );
    }

    return (
        <div style={{ minHeight: '100vh', background: '#fcfaf7', fontFamily: "'Inter', sans-serif", padding: '40px 24px', boxSizing: 'border-box' }}>
            <div style={{ maxWidth: '1000px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '32px' }}>
                
                {/* Job Header */}
                <div className="glass-card" style={{
                    background: '#fff',
                    border: '1px solid #e0d9cf',
                    borderRadius: '24px',
                    padding: '40px',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center'
                }}>
                    <div>
                        <span style={{ fontSize: '0.85rem', fontWeight: 700, color: '#6b6a67', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                            Careers at {job.company?.companyName}
                        </span>
                        <h1 style={{ margin: '8px 0 12px 0', fontSize: '2.25rem', fontWeight: 800, color: '#bf4624' }}>{job.title}</h1>
                        <p style={{ margin: 0, color: '#6b6a67', fontWeight: 600 }}>📍 {job.company?.location || 'Remote'}</p>
                    </div>
                    <div style={{ background: 'rgba(191, 70, 36, 0.08)', padding: '24px', borderRadius: '20px', textAlign: 'center' }}>
                        <Sparkles className="w-8 h-8 mx-auto" style={{ color: '#bf4624', marginBottom: '8px' }} />
                        <span style={{ fontSize: '0.85rem', fontWeight: 800, color: '#bf4624', display: 'block' }}>Automated Screening</span>
                    </div>
                </div>

                {/* Main Screening wizard container */}
                <div style={{ display: 'grid', gridTemplateColumns: '3fr 2fr', gap: '32px', alignItems: 'flex-start' }}>
                    
                    {/* Left Panel: Active Screening Wizard */}
                    <div className="glass-card" style={{ background: '#fff', border: '1px solid #e0d9cf', borderRadius: '24px', padding: '40px' }}>
                        
                        {/* Progress Stepper bar */}
                        {step < 5 && (
                            <div style={{ display: 'flex', gap: '8px', marginBottom: '32px' }}>
                                {[1, 2, 3, 4].map((s) => (
                                    <div key={s} style={{
                                        flex: 1,
                                        height: '6px',
                                        background: step >= s ? '#bf4624' : '#e0d9cf',
                                        borderRadius: '3px',
                                        transition: 'all 0.3s ease'
                                    }} />
                                ))}
                            </div>
                        )}

                        {/* STEP 1: WELCOME & PLATFORM REGISTER GATES */}
                        {step === 1 && (
                            <div style={{ textAlign: 'center', padding: '24px 0' }}>
                                <Lock className="w-12 h-12 mx-auto" style={{ color: '#bf4624', marginBottom: '20px' }} />
                                <h2 style={{ fontSize: '1.5rem', fontWeight: 800, color: '#1e1e10', margin: '0 0 12px 0' }}>
                                    Candidate Authentication Required
                                </h2>
                                <p style={{ color: '#6b6a67', fontSize: '0.98rem', lineHeight: 1.5, margin: '0 0 32px 0' }}>
                                    To apply and run the screening assessment pipeline (ATS resume analysis, MCQ verification, and proctored technical interview), please log in to your Playtree account. Don't worry—it takes 10 seconds!
                                </p>
                                
                                <div style={{ display: 'flex', gap: '16px', justifyContent: 'center' }}>
                                    <button
                                        onClick={() => navigate('/login', { state: { redirect: window.location.pathname } })}
                                        className="btn-primary"
                                        style={{ padding: '14px 28px', borderRadius: '12px', fontSize: '0.95rem', cursor: 'pointer', border: 'none', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '8px' }}
                                    >
                                        Sign In <ArrowRight className="w-4 h-4" />
                                    </button>
                                    <button
                                        onClick={() => navigate('/register', { state: { redirect: window.location.pathname } })}
                                        style={{ padding: '14px 28px', borderRadius: '12px', fontSize: '0.95rem', cursor: 'pointer', border: '1px solid #e0d9cf', background: '#fff', color: '#bf4624', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '8px' }}
                                    >
                                        <UserPlus className="w-4 h-4" /> Register
                                    </button>
                                </div>
                            </div>
                        )}

                        {/* STEP 2: RESUME UPLOAD & ATS MATCH */}
                        {step === 2 && (
                            <div>
                                <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#1e1e10', margin: '0 0 12px 0', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                    <FileText className="w-5 h-5" style={{ color: '#bf4624' }} /> Step 1: Upload PDF Resume
                                </h3>
                                <p style={{ color: '#6b6a67', fontSize: '0.9rem', lineHeight: 1.5, marginBottom: '24px' }}>
                                    Your resume will be parsed and evaluated against standard keyword match lists, core qualifications, and missing skills.
                                </p>

                                <form onSubmit={handleResumeUpload} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                                    <div style={{ border: '2px dashed #e0d9cf', padding: '32px', borderRadius: '16px', background: '#faf8f5', textAlign: 'center' }}>
                                        <input
                                            type="file"
                                            required
                                            accept="application/pdf"
                                            onChange={(e) => setFile(e.target.files[0])}
                                            style={{ display: 'block', margin: '0 auto 12px auto' }}
                                        />
                                        <span style={{ fontSize: '0.8rem', color: '#9c9b98' }}>PDF format only. Maximum size 5MB.</span>
                                    </div>
                                    <button
                                        type="submit"
                                        disabled={uploadingResume || !file}
                                        className="btn-primary"
                                        style={{ padding: '14px 24px', borderRadius: '12px', border: 'none', cursor: 'pointer', fontWeight: 700, alignSelf: 'flex-start' }}
                                    >
                                        {uploadingResume ? 'Processing & Matching...' : 'Upload & Match Resume'}
                                    </button>
                                </form>
                            </div>
                        )}

                        {/* STEP 3: MCQ TESTING */}
                        {step === 3 && (
                            <div>
                                <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#1e1e10', margin: '0 0 8px 0', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                    <Award className="w-5 h-5" style={{ color: '#bf4624' }} /> Step 2: Skill MCQ Verification
                                </h3>
                                <p style={{ color: '#6b6a67', fontSize: '0.9rem', marginBottom: '24px' }}>
                                    Verify your technical strength in the required role skills. Check the boxes below to choose the correct options.
                                </p>

                                {mcqQuestions.length > 0 ? (
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                                        <div style={{ background: '#faf8f5', border: '1px solid #e0d9cf', padding: '24px', borderRadius: '16px' }}>
                                            <span style={{ fontSize: '0.8rem', color: '#bf4624', fontWeight: 700, textTransform: 'uppercase' }}>
                                                Question {currentQuestionIdx + 1} of {mcqQuestions.length}
                                            </span>
                                            <p style={{ fontWeight: 700, color: '#1e1e10', margin: '8px 0 20px 0', fontSize: '1.05rem', lineHeight: 1.5 }}>
                                                {mcqQuestions[currentQuestionIdx].question}
                                            </p>
                                            
                                            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                                {mcqQuestions[currentQuestionIdx].options.map((opt, oIdx) => (
                                                    <button
                                                        key={oIdx}
                                                        onClick={() => handleAnswerSelect(currentQuestionIdx, oIdx)}
                                                        style={{
                                                            padding: '14px 18px',
                                                            borderRadius: '12px',
                                                            border: '1.5px solid',
                                                            borderColor: selectedAnswers[currentQuestionIdx] === oIdx ? '#bf4624' : '#e0d9cf',
                                                            background: selectedAnswers[currentQuestionIdx] === oIdx ? 'rgba(191, 70, 36, 0.04)' : '#fff',
                                                            color: '#1e1e10',
                                                            fontSize: '0.92rem',
                                                            fontWeight: selectedAnswers[currentQuestionIdx] === oIdx ? 700 : 500,
                                                            textAlign: 'left',
                                                            cursor: 'pointer',
                                                            transition: 'all 0.15s ease'
                                                        }}
                                                    >
                                                        {opt}
                                                    </button>
                                                ))}
                                            </div>
                                        </div>

                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                            <button
                                                disabled={currentQuestionIdx === 0}
                                                onClick={() => setCurrentQuestionIdx(p => p - 1)}
                                                style={{ padding: '10px 20px', borderRadius: '10px', border: '1px solid #e0d9cf', background: '#fff', color: '#6b6a67', fontWeight: 600, cursor: 'pointer' }}
                                            >
                                                Previous
                                            </button>

                                            {currentQuestionIdx < mcqQuestions.length - 1 ? (
                                                <button
                                                    disabled={selectedAnswers[currentQuestionIdx] === undefined}
                                                    onClick={() => setCurrentQuestionIdx(p => p + 1)}
                                                    className="btn-primary"
                                                    style={{ padding: '10px 24px', borderRadius: '10px', border: 'none', fontWeight: 700, cursor: 'pointer' }}
                                                >
                                                    Next Question
                                                </button>
                                            ) : (
                                                <button
                                                    disabled={Object.keys(selectedAnswers).length < mcqQuestions.length}
                                                    onClick={submitMCQTest}
                                                    className="btn-primary"
                                                    style={{ padding: '12px 28px', borderRadius: '10px', border: 'none', fontWeight: 800, cursor: 'pointer' }}
                                                >
                                                    Complete Test
                                                </button>
                                            )}
                                        </div>
                                    </div>
                                ) : (
                                    <div style={{ padding: '40px', textAlign: 'center', color: '#9c9b98' }}>
                                        <AlertTriangle className="w-10 h-10 mx-auto" style={{ marginBottom: '12px' }} />
                                        <p>Failed to generate questions. Proceeding directly...</p>
                                        <button onClick={() => setStep(4)} className="btn-primary" style={{ marginTop: '16px', padding: '10px 20px', borderRadius: '8px', border: 'none' }}>Continue</button>
                                    </div>
                                )}
                            </div>
                        )}

                        {/* STEP 4: PROCTORED VOICE INTERVIEW TURN */}
                        {step === 4 && (
                            <div>
                                <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#1e1e10', margin: '0 0 8px 0', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                    <Sparkles className="w-5 h-5" style={{ color: '#bf4624' }} /> Step 3: AI Voice Mock Interview
                                </h3>
                                <p style={{ color: '#6b6a67', fontSize: '0.9rem', marginBottom: '24px' }}>
                                    The AI interviewer has compiled an opening turn based on your resume and matching skills. Read the question below and enter your answer.
                                </p>

                                <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                                    <div style={{ background: 'rgba(191, 70, 36, 0.04)', border: '1.5px solid rgba(191, 70, 36, 0.15)', padding: '24px', borderRadius: '16px' }}>
                                        <span style={{ fontSize: '0.78rem', color: '#bf4624', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                                            AI Interviewer Question
                                        </span>
                                        <p style={{ fontWeight: 700, color: '#1e1e10', margin: '8px 0 0 0', fontSize: '1.05rem', lineHeight: 1.5 }}>
                                            {interviewQuestion || "Welcome to the Mock Interview! Please introduce yourself and outline a prominent project from your resume where you owned the technical delivery."}
                                        </p>
                                    </div>

                                    <div>
                                        <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, color: '#4a4947', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                                            Your Detailed Answer
                                        </label>
                                        <textarea
                                            rows={6}
                                            placeholder="Provide a detailed, technical response answering the mock interviewer's opening question..."
                                            value={interviewAnswer}
                                            onChange={(e) => setInterviewAnswer(e.target.value)}
                                            style={{ width: '100%', padding: '16px', borderRadius: '12px', border: '1px solid #e0d9cf', background: '#faf8f5', fontSize: '0.95rem', boxSizing: 'border-box', resize: 'vertical', outline: 'none' }}
                                        />
                                    </div>

                                    <button
                                        disabled={interviewLoading || !interviewAnswer.trim()}
                                        onClick={submitVoiceTurn}
                                        className="btn-primary"
                                        style={{ padding: '14px 28px', borderRadius: '12px', border: 'none', cursor: 'pointer', fontWeight: 800, alignSelf: 'flex-start' }}
                                    >
                                        {interviewLoading ? 'Submitting response...' : 'Complete & Submit Application'}
                                    </button>
                                </div>
                            </div>
                        )}

                        {/* STEP 5: SUCCESS COMPLETION */}
                        {step === 5 && (
                            <div style={{ textAlign: 'center', padding: '32px 0' }}>
                                <CheckCircle className="w-16 h-16 mx-auto" style={{ color: '#10b981', marginBottom: '24px' }} />
                                <h2 style={{ fontSize: '1.75rem', fontWeight: 800, color: '#1e1e10', margin: '0 0 12px 0' }}>
                                    Application Submitted!
                                </h2>
                                <p style={{ color: '#6b6a67', fontSize: '1rem', lineHeight: 1.6, margin: '0 0 32px 0', maxWidth: '500px', marginLeft: 'auto', marginRight: 'auto' }}>
                                    Thank you for completing the screening pipeline. <strong>{job.company?.companyName}</strong> has successfully received your ATS parsed profile, MCQ score ({mcqScore || 0}%), and technical mock voice interview records!
                                </p>
                                <button
                                    onClick={() => navigate('/dashboard')}
                                    className="btn-primary"
                                    style={{ padding: '14px 28px', borderRadius: '12px', border: 'none', cursor: 'pointer', fontWeight: 700 }}
                                >
                                    Return to My Copilot Dashboard
                                </button>
                            </div>
                        )}

                    </div>

                    {/* Right Panel: Job Description Summary & Required Skills */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
                        <div className="glass-card" style={{ background: '#fff', border: '1px solid #e0d9cf', borderRadius: '24px', padding: '32px' }}>
                            <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: '#1e1e10', margin: '0 0 16px 0' }}>Job Description</h3>
                            <p style={{ margin: 0, color: '#6b6a67', fontSize: '0.92rem', lineHeight: 1.5, whiteSpace: 'pre-line' }}>
                                {job.description}
                            </p>
                        </div>

                        <div className="glass-card" style={{ background: '#fff', border: '1px solid #e0d9cf', borderRadius: '24px', padding: '32px' }}>
                            <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: '#1e1e10', margin: '0 0 16px 0' }}>Required Core Skills</h3>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                                {job.requiredSkills?.map((s, idx) => (
                                    <span key={idx} style={{ padding: '5px 12px', borderRadius: '8px', background: '#faf8f5', border: '1px solid #e0d9cf', fontSize: '0.8rem', color: '#bf4624', fontWeight: 700 }}>{s}</span>
                                ))}
                            </div>
                        </div>
                    </div>

                </div>

            </div>
        </div>
    );
};

export default CustomScreeningLanding;
