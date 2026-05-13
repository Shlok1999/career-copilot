import React, { useState, useEffect } from 'react';
import { Users, FileText, Calendar, Shield, LogOut, ChevronDown, ChevronUp } from 'lucide-react';

const AdminPanel = () => {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [activeTab, setActiveTab] = useState('users');
    const [data, setData] = useState({ users: [], tests: [], resumes: [] });
    const [loading, setLoading] = useState(false);
    const [expandedRows, setExpandedRows] = useState({});

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5001';
            const res = await fetch(`${API_URL}/api/admin/login`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username, password })
            });
            const result = await res.json();
            if (res.ok) {
                localStorage.setItem('adminToken', result.token);
                setIsAuthenticated(true);
            } else {
                alert(result.message);
            }
        } catch (err) {
            alert('Login failed');
        }
    };

    const fetchData = async (tab) => {
        setLoading(true);
        try {
            const token = localStorage.getItem('adminToken');
            const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5001';
            const res = await fetch(`${API_URL}/api/admin/${tab}`, {
                headers: { 'Authorization': `Bearer ${token}` }
            });
            const result = await res.json();
            if (res.ok) {
                setData(prev => ({ ...prev, [tab]: result }));
            }
        } catch (err) {
            console.error('Fetch failed', err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (isAuthenticated) {
            fetchData(activeTab);
        }
    }, [isAuthenticated, activeTab]);

    const toggleRow = (id) => {
        setExpandedRows(prev => ({ ...prev, [id]: !prev[id] }));
    };

    if (!isAuthenticated) {
        return (
            <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#f1f5f9' }}>
                <div style={{ background: '#fff', padding: '40px', borderRadius: '16px', boxShadow: '0 10px 25px rgba(0,0,0,0.05)', width: '100%', maxWidth: '400px' }}>
                    <div style={{ textAlign: 'center', marginBottom: '32px' }}>
                        <div style={{ display: 'inline-flex', padding: '12px', background: 'rgba(249,115,22,0.1)', borderRadius: '12px', color: 'var(--accent-primary)', marginBottom: '16px' }}>
                            <Shield className="w-8 h-8" />
                        </div>
                        <h2 style={{ fontSize: '1.5rem', fontWeight: 800 }}>Admin Login</h2>
                    </div>
                    <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                        <div>
                            <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '8px' }}>Username</label>
                            <input 
                                type="text" 
                                value={username} 
                                onChange={(e) => setUsername(e.target.value)}
                                style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #e2e8f0' }}
                                required
                            />
                        </div>
                        <div>
                            <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '8px' }}>Password</label>
                            <input 
                                type="password" 
                                value={password} 
                                onChange={(e) => setPassword(e.target.value)}
                                style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #e2e8f0' }}
                                required
                            />
                        </div>
                        <button type="submit" className="btn-primary" style={{ padding: '12px', fontWeight: 700 }}>
                            Enter Admin Panel
                        </button>
                    </form>
                </div>
            </div>
        );
    }

    return (
        <div style={{ minHeight: '100vh', background: '#f8fafc' }}>
            <nav style={{ background: '#fff', borderBottom: '1px solid #e2e8f0', padding: '0 24px' }}>
                <div style={{ maxWidth: '1400px', margin: '0 auto', height: '72px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <Shield className="w-6 h-6" style={{ color: 'var(--accent-primary)' }} />
                        <h1 style={{ fontWeight: 800, fontSize: '1.25rem' }}>Playtree Alpha Admin</h1>
                    </div>
                    <button 
                        onClick={() => setIsAuthenticated(false)}
                        style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#ef4444', fontWeight: 600, border: 'none', background: 'none', cursor: 'pointer' }}
                    >
                        <LogOut className="w-5 h-5" /> Logout
                    </button>
                </div>
            </nav>

            <div style={{ maxWidth: '1400px', margin: '40px auto', padding: '0 24px' }}>
                <div style={{ display: 'flex', gap: '12px', marginBottom: '32px' }}>
                    <button 
                        onClick={() => setActiveTab('users')}
                        style={{ padding: '12px 24px', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '10px', fontWeight: 600, cursor: 'pointer', border: '1px solid #e2e8f0', background: activeTab === 'users' ? 'var(--accent-primary)' : '#fff', color: activeTab === 'users' ? '#fff' : '#64748b' }}
                    >
                        <Users className="w-5 h-5" /> Users
                    </button>
                    <button 
                        onClick={() => setActiveTab('tests')}
                        style={{ padding: '12px 24px', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '10px', fontWeight: 600, cursor: 'pointer', border: '1px solid #e2e8f0', background: activeTab === 'tests' ? 'var(--accent-primary)' : '#fff', color: activeTab === 'tests' ? '#fff' : '#64748b' }}
                    >
                        <Calendar className="w-5 h-5" /> Scheduled Tests
                    </button>
                    <button 
                        onClick={() => setActiveTab('resumes')}
                        style={{ padding: '12px 24px', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '10px', fontWeight: 600, cursor: 'pointer', border: '1px solid #e2e8f0', background: activeTab === 'resumes' ? 'var(--accent-primary)' : '#fff', color: activeTab === 'resumes' ? '#fff' : '#64748b' }}
                    >
                        <FileText className="w-5 h-5" /> Resume Data
                    </button>
                </div>

                <div style={{ background: '#fff', borderRadius: '16px', border: '1px solid #e2e8f0', overflow: 'hidden' }}>
                    {loading ? (
                        <div style={{ padding: '100px', textAlign: 'center', color: '#64748b' }}>Loading data...</div>
                    ) : (
                        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                            <thead style={{ background: '#f8fafc', borderBottom: '1px solid #e2e8f0' }}>
                                {activeTab === 'users' && (
                                    <tr>
                                        <th style={{ padding: '16px 24px' }}>Name</th>
                                        <th style={{ padding: '16px 24px' }}>Email</th>
                                        <th style={{ padding: '16px 24px' }}>Plan</th>
                                        <th style={{ padding: '16px 24px' }}>Joined</th>
                                    </tr>
                                )}
                                {activeTab === 'tests' && (
                                    <tr>
                                        <th style={{ padding: '16px 24px' }}>User</th>
                                        <th style={{ padding: '16px 24px' }}>Skills</th>
                                        <th style={{ padding: '16px 24px' }}>Test Date</th>
                                        <th style={{ padding: '16px 24px' }}>Status</th>
                                    </tr>
                                )}
                                {activeTab === 'resumes' && (
                                    <tr>
                                        <th style={{ padding: '16px 24px' }}>User</th>
                                        <th style={{ padding: '16px 24px' }}>Target Role</th>
                                        <th style={{ padding: '16px 24px' }}>Score</th>
                                        <th style={{ padding: '16px 24px' }}>Actions</th>
                                    </tr>
                                )}
                            </thead>
                            <tbody>
                                {data[activeTab].map((item, idx) => (
                                    <React.Fragment key={item._id || idx}>
                                        <tr style={{ borderBottom: '1px solid #f1f5f9' }}>
                                            {activeTab === 'users' && (
                                                <>
                                                    <td style={{ padding: '16px 24px', fontWeight: 600 }}>{item.name}</td>
                                                    <td style={{ padding: '16px 24px', color: '#64748b' }}>{item.email}</td>
                                                    <td style={{ padding: '16px 24px' }}>
                                                        <span style={{ padding: '4px 10px', borderRadius: '20px', fontSize: '0.75rem', fontWeight: 700, background: item.isPro ? '#dcfce7' : '#f1f5f9', color: item.isPro ? '#166534' : '#64748b' }}>
                                                            {item.proPlan?.toUpperCase() || 'FREE'}
                                                        </span>
                                                    </td>
                                                    <td style={{ padding: '16px 24px', color: '#64748b' }}>{new Date(item.createdAt).toLocaleDateString()}</td>
                                                </>
                                            )}
                                            {activeTab === 'tests' && (
                                                <>
                                                    <td style={{ padding: '16px 24px', fontWeight: 600 }}>{item.user?.name || 'Unknown'}</td>
                                                    <td style={{ padding: '16px 24px' }}>{item.skills?.join(', ')}</td>
                                                    <td style={{ padding: '16px 24px' }}>{new Date(item.testDate).toLocaleDateString()}</td>
                                                    <td style={{ padding: '16px 24px' }}>
                                                        <span style={{ color: item.status === 'completed' ? '#10b981' : '#f59e0b', fontWeight: 600 }}>{item.status}</span>
                                                    </td>
                                                </>
                                            )}
                                            {activeTab === 'resumes' && (
                                                <>
                                                    <td style={{ padding: '16px 24px', fontWeight: 600 }}>{item.user?.name || 'Unknown'}</td>
                                                    <td style={{ padding: '16px 24px' }}>{item.targetRole}</td>
                                                    <td style={{ padding: '16px 24px', fontWeight: 700, color: 'var(--accent-primary)' }}>{item.analysis?.atsScore || 'N/A'}</td>
                                                    <td style={{ padding: '16px 24px' }}>
                                                        <button 
                                                            onClick={() => toggleRow(item._id)}
                                                            style={{ border: 'none', background: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--accent-primary)', fontWeight: 600 }}
                                                        >
                                                            {expandedRows[item._id] ? <><ChevronUp className="w-4 h-4" /> Hide Data</> : <><ChevronDown className="w-4 h-4" /> View Data</>}
                                                        </button>
                                                    </td>
                                                </>
                                            )}
                                        </tr>
                                        {activeTab === 'resumes' && expandedRows[item._id] && (
                                            <tr>
                                                <td colSpan="4" style={{ padding: '24px', background: '#f8fafc' }}>
                                                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
                                                        <div>
                                                            <h5 style={{ fontWeight: 700, marginBottom: '12px' }}>Extracted Skills</h5>
                                                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                                                                {item.extractedSkills?.map((s, i) => (
                                                                    <span key={i} style={{ padding: '4px 12px', background: '#fff', border: '1px solid #e2e8f0', borderRadius: '6px', fontSize: '0.8rem' }}>{s}</span>
                                                                ))}
                                                            </div>
                                                        </div>
                                                        <div>
                                                            <h5 style={{ fontWeight: 700, marginBottom: '12px' }}>Analysis Summary</h5>
                                                            <p style={{ fontSize: '0.85rem', color: '#64748b', lineHeight: 1.6 }}>{item.analysis?.summary}</p>
                                                        </div>
                                                    </div>
                                                </td>
                                            </tr>
                                        )}
                                    </React.Fragment>
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>
            </div>
        </div>
    );
};

export default AdminPanel;
