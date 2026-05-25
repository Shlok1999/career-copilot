import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Briefcase, UserCheck } from 'lucide-react';
import logoUrl from '../assets/slashcareers.png';

export const PortalGateway = () => {
    const navigate = useNavigate();

    return (
        <div style={styles.container}>
            {/* Top Logo */}
            <div style={styles.logoContainer}>
                <img src={logoUrl} alt="Playtree Logo" style={styles.logo} />
            </div>

            {/* Typography Header */}
            <div style={styles.header}>
                <h1 style={styles.title}>SlashCareers</h1>
                <p style={styles.subtitle}>Supercharge recruitment or fast-track your career. Select your path.</p>
            </div>

            {/* Choices Grid */}
            <div style={styles.grid}>
                {/* B2C Candidate Card */}
                <motion.div 
                    onClick={() => navigate('/candidate')}
                    whileHover={{ y: -6, boxShadow: '0 12px 30px rgba(0,0,0,0.06)', borderColor: 'var(--accent-primary)' }}
                    style={{ ...styles.card, borderLeft: '5px solid var(--accent-primary)' }}
                >
                    <div style={styles.iconWrapper}>
                        <UserCheck size={36} color="var(--accent-primary)" />
                    </div>
                    <h3 style={styles.cardTitle}>I am looking for a job</h3>
                    <p style={styles.cardDesc}>
                        Analyze your resume, verify technical depth with AI MCQ testing, bridge skill gaps, and take interactive Live AI Mock interviews.
                    </p>
                    <span style={styles.cardLink}>Explore candidate copilot &rarr;</span>
                </motion.div>

                {/* B2B Hiring Manager Card */}
                <motion.div 
                    onClick={() => navigate('/business')}
                    whileHover={{ y: -6, boxShadow: '0 12px 30px rgba(0,0,0,0.06)', borderColor: '#111110' }}
                    style={{ ...styles.card, borderLeft: '5px solid #111110' }}
                >
                    <div style={{ ...styles.iconWrapper, background: 'rgba(17, 17, 16, 0.08)' }}>
                        <Briefcase size={36} color="#111110" />
                    </div>
                    <h3 style={styles.cardTitle}>I want to hire</h3>
                    <p style={styles.cardDesc}>
                        Embed a link to your career page. Screen applicants automatically using custom live MCQ tests, AI live voice screenings, and proctoring.
                    </p>
                    <span style={{ ...styles.cardLink, color: '#111110' }}>Explore business platform &rarr;</span>
                </motion.div>
            </div>
            
            <div style={styles.footer}>
                © {new Date().getFullYear()} SlashCareers. All rights reserved.
            </div>
        </div>
    );
};

const styles = {
    container: {
        minHeight: '100vh',
        background: '#f2ede4', // Warm cream background
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '40px 24px',
        fontFamily: "'Inter', sans-serif",
        boxSizing: 'border-box'
    },
    logoContainer: {
        marginBottom: '32px'
    },
    logo: {
        height: '60px',
        width: 'auto',
        transform: 'scale(1.8)'
    },
    header: {
        textAlign: 'center',
        maxWidth: '500px',
        marginBottom: '48px'
    },
    title: {
        fontSize: '2.5rem',
        fontWeight: 800,
        fontFamily: "'Space Grotesk', sans-serif",
        color: '#111110',
        marginBottom: '12px',
        letterSpacing: '-0.04em'
    },
    subtitle: {
        fontSize: '0.98rem',
        color: '#6b6a67',
        lineHeight: 1.5
    },
    grid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
        gap: '28px',
        maxWidth: '780px',
        width: '100%',
        marginBottom: '64px'
    },
    card: {
        background: '#fffcf8',
        border: '1px solid #e0d9cf',
        borderRadius: '16px',
        padding: '36px',
        cursor: 'pointer',
        display: 'flex',
        flexDirection: 'column',
        transition: 'all 0.25s ease',
        boxShadow: '0 4px 16px rgba(0,0,0,0.015)'
    },
    iconWrapper: {
        width: '64px',
        height: '64px',
        borderRadius: '12px',
        background: 'rgba(191, 70, 36, 0.08)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: '24px'
    },
    cardTitle: {
        fontSize: '1.25rem',
        fontWeight: 800,
        fontFamily: "'Space Grotesk', sans-serif",
        color: '#111110',
        marginBottom: '12px'
    },
    cardDesc: {
        fontSize: '0.88rem',
        color: '#6b6a67',
        lineHeight: 1.6,
        marginBottom: '28px',
        flex: 1
    },
    cardLink: {
        fontSize: '0.9rem',
        fontWeight: 700,
        color: 'var(--accent-primary)',
        fontFamily: "'Space Grotesk', sans-serif"
    },
    footer: {
        color: '#a19f99',
        fontSize: '0.78rem',
        letterSpacing: '0.04em'
    }
};
export default PortalGateway;
