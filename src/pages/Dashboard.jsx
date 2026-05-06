import React, { useState } from 'react';
import { LayoutDashboard, FileText, Map, Award, Settings, LogOut } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

function Dashboard() {
  const [activeTab, setActiveTab] = useState('overview');
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate('/');
  };

  const tabs = [
    { id: 'overview', label: 'Overview', icon: <LayoutDashboard className="w-5 h-5" /> },
    { id: 'resumes', label: 'Resumes', icon: <FileText className="w-5 h-5" /> },
    { id: 'roadmaps', label: 'Roadmaps', icon: <Map className="w-5 h-5" /> },
    { id: 'assessments', label: 'Assessments', icon: <Award className="w-5 h-5" /> },
    { id: 'settings', label: 'Settings', icon: <Settings className="w-5 h-5" /> },
  ];

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: 'var(--bg-color)' }}>
      {/* Sidebar */}
      <aside style={{ width: '250px', background: '#fff', borderRight: '1px solid var(--card-border)', display: 'flex', flexDirection: 'column', padding: '24px 0' }}>
        <div style={{ padding: '0 24px', display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '40px' }}>
          <div style={{ background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-tertiary))', width: '32px', height: '32px', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 'bold', fontSize: '0.9rem' }}>
            PT
          </div>
          <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '1.25rem', letterSpacing: '-0.02em' }}>Playtree</span>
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
                transition: 'all 0.2s ease'
              }}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </nav>

        <div style={{ padding: '0 12px', marginTop: 'auto' }}>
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
              color: 'var(--text-secondary)'
            }}
          >
            <LogOut className="w-5 h-5" />
            Log out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main style={{ flex: 1, padding: '40px' }}>
        <header style={{ marginBottom: '40px' }}>
          <h1 style={{ fontSize: '2rem', textTransform: 'capitalize' }}>{activeTab}</h1>
          <p style={{ color: 'var(--text-secondary)' }}>Welcome to your Playtree dashboard.</p>
        </header>

        <div className="glass-card" style={{ padding: '40px', background: '#fff', minHeight: '400px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ textAlign: 'center', color: 'var(--text-secondary)' }}>
            <div style={{ width: '64px', height: '64px', background: '#f8fafc', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px auto' }}>
              {tabs.find(t => t.id === activeTab)?.icon}
            </div>
            <h3 style={{ fontSize: '1.25rem', color: 'var(--text-primary)', marginBottom: '8px' }}>{activeTab} Content</h3>
            <p>This section is under construction.</p>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Dashboard;
