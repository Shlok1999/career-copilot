import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

function Signup() {
  const navigate = useNavigate();

  const handleSignup = (e) => {
    e.preventDefault();
    // Mock signup, go to dashboard
    navigate('/dashboard');
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px' }}>
      <div className="glass-card" style={{ width: '100%', maxWidth: '400px', padding: '40px', background: '#fff' }}>
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <div style={{ background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-tertiary))', width: '48px', height: '48px', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 'bold', fontSize: '1.25rem', margin: '0 auto 16px auto' }}>
            PT
          </div>
          <h1 style={{ fontSize: '2rem', marginBottom: '8px' }}>Create an account</h1>
          <p style={{ color: 'var(--text-secondary)' }}>Start your journey with Playtree</p>
        </div>
        
        <form onSubmit={handleSignup} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '8px', fontWeight: 600, fontSize: '0.9rem' }}>Full Name</label>
            <input type="text" required style={{ width: '100%', padding: '12px 16px', borderRadius: '8px', border: '1px solid var(--card-border)', background: '#f8fafc', fontSize: '1rem', outline: 'none' }} placeholder="John Doe" />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '8px', fontWeight: 600, fontSize: '0.9rem' }}>Email address</label>
            <input type="email" required style={{ width: '100%', padding: '12px 16px', borderRadius: '8px', border: '1px solid var(--card-border)', background: '#f8fafc', fontSize: '1rem', outline: 'none' }} placeholder="you@example.com" />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '8px', fontWeight: 600, fontSize: '0.9rem' }}>Password</label>
            <input type="password" required style={{ width: '100%', padding: '12px 16px', borderRadius: '8px', border: '1px solid var(--card-border)', background: '#f8fafc', fontSize: '1rem', outline: 'none' }} placeholder="••••••••" />
          </div>
          <button type="submit" className="btn-primary" style={{ width: '100%', marginTop: '8px', borderRadius: '8px' }}>Sign up</button>
        </form>
        
        <div style={{ marginTop: '24px', textAlign: 'center', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
          Already have an account? <Link to="/login" style={{ color: 'var(--accent-primary)', fontWeight: 600 }}>Log in</Link>
        </div>
      </div>
    </div>
  );
}

export default Signup;
