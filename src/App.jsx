import React from 'react';
import { motion } from 'framer-motion';
import { FileText, TrendingUp, Target, RefreshCw, Map, Award, ChevronRight, Zap, CheckCircle2 } from 'lucide-react';

const features = [
  {
    icon: <FileText className="w-8 h-8" style={{ color: 'var(--accent-primary)' }} />,
    title: "AI Resume Analyzer",
    description: "Upload your PDF. Get ATS score, strength analysis, and missing keywords in seconds."
  },
  {
    icon: <TrendingUp className="w-8 h-8" style={{ color: 'var(--accent-secondary)' }} />,
    title: "Job Market Demand",
    description: "Real-time analysis of job postings to find trending skills and exactly what hiring managers want."
  },
  {
    icon: <Target className="w-8 h-8" style={{ color: 'var(--accent-tertiary)' }} />,
    title: "Skill Gap Detection",
    description: "Compare your current skills against market demand. Know exactly what you're missing."
  },
  {
    icon: <RefreshCw className="w-8 h-8" style={{ color: 'var(--accent-primary)' }} />,
    title: "Wannabe Resume",
    description: "See your target-state ideal resume. Know what your profile should look like to get hired."
  },
  {
    icon: <Map className="w-8 h-8" style={{ color: 'var(--accent-secondary)' }} />,
    title: "Career Roadmap",
    description: "Generate priority-based, step-by-step learning plans to fill your skill gaps quickly."
  },
  {
    icon: <Award className="w-8 h-8" style={{ color: 'var(--accent-tertiary)' }} />,
    title: "MCQ Assessments",
    description: "Test your knowledge with AI-generated quizzes to ensure you are interview-ready."
  }
];

const steps = [
  { step: "01", title: "Upload Resume", desc: "Drop your current PDF or DOCX resume to start the analysis." },
  { step: "02", title: "Select Role", desc: "Choose your target job role (e.g., Fullstack Developer)." },
  { step: "03", title: "Find Gaps", desc: "Discover exactly which skills you need to learn to get hired." },
  { step: "04", title: "Get Roadmap", desc: "Follow a personalized AI-generated weekly learning plan." }
];

function App() {
  return (
    <div style={{ position: 'relative', overflow: 'hidden' }}>
      {/* Background Orbs */}
      <div className="glow-orb orb-1"></div>
      <div className="glow-orb orb-2"></div>
      <div className="glow-orb orb-3"></div>

      {/* Navbar */}
      <nav style={{ padding: '24px 0', borderBottom: '1px solid rgba(0,0,0,0.04)', background: 'rgba(255,255,255,0.8)', backdropFilter: 'blur(10px)', position: 'sticky', top: 0, zIndex: 100 }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{ background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-tertiary))', width: '36px', height: '36px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 'bold' }}>
              PT
            </div>
            <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '1.25rem', letterSpacing: '-0.02em' }}>Playtree</span>
          </div>
          <div className="responsive-nav-links">
            <a href="#" style={{ fontWeight: 600, color: 'var(--text-secondary)', marginRight: '16px' }}>Features</a>
            <a href="#" style={{ fontWeight: 600, color: 'var(--text-secondary)', marginRight: '16px' }}>Pricing</a>
            <button className="btn-secondary" style={{ padding: '10px 24px', fontSize: '0.9rem' }}>Log in</button>
            <button className="btn-primary" style={{ padding: '10px 24px', fontSize: '0.9rem' }}>Sign up</button>
          </div>
          <button className="responsive-nav-mobile-btn">Menu</button>
        </div>
      </nav>

      {/* Hero Section - Split Layout */}
      <section className="section" style={{ paddingTop: '80px', paddingBottom: '80px' }}>
        <div className="container hero-grid">
          
          {/* Left Column: Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="pill">✨ Your AI Career Operating System</span>
            <h1 style={{ fontSize: '4rem', marginBottom: '24px', lineHeight: 1.1 }}>
              From Confused to <br />
              <span className="gradient-text">Job Ready</span>
            </h1>
            <p style={{ fontSize: '1.2rem', color: 'var(--text-secondary)', marginBottom: '40px', maxWidth: '500px' }}>
              Stop guessing what companies want. Analyze your resume against real market demand, identify skill gaps, and follow AI-generated learning roadmaps.
            </p>
            <div className="hero-buttons">
              <button className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                Analyze My Resume <ChevronRight className="w-5 h-5" />
              </button>
              <button className="btn-secondary">
                View Demo
              </button>
            </div>
            <div style={{ marginTop: '32px', display: 'flex', alignItems: 'center', gap: '12px', color: 'var(--text-secondary)', fontSize: '0.9rem', fontWeight: 600 }}>
              <div style={{ display: 'flex', marginLeft: '10px' }}>
                {[1,2,3,4].map(i => (
                  <div key={i} style={{ width: '32px', height: '32px', borderRadius: '50%', background: '#e2e8f0', border: '2px solid white', marginLeft: '-10px' }}></div>
                ))}
              </div>
              Trusted by 10,000+ ambitious job seekers
            </div>
          </motion.div>

          {/* Right Column: UI Mockup */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="floating"
            style={{ position: 'relative' }}
          >
            <div style={{ 
              background: '#ffffff', 
              border: '1px solid rgba(0,0,0,0.06)', 
              borderRadius: '24px', 
              padding: '16px',
              boxShadow: '0 25px 50px -12px rgba(249, 115, 22, 0.15)',
              position: 'relative',
              zIndex: 10
            }}>
              <div style={{ background: '#f8fafc', borderRadius: '16px', padding: '32px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
                
                {/* Score Card */}
                <div className="glass-card" style={{ padding: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', border: 'none', flexWrap: 'wrap', gap: '16px' }}>
                  <div>
                    <h3 style={{ fontSize: '1.25rem', marginBottom: '4px' }}>Job Readiness Score</h3>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Target Role: Fullstack Engineer</p>
                  </div>
                  <div style={{ background: 'rgba(249, 115, 22, 0.1)', width: '70px', height: '70px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '50%', border: '2px solid rgba(249, 115, 22, 0.3)' }}>
                    <span style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--accent-primary)' }}>72</span>
                  </div>
                </div>

                {/* Gap Analysis */}
                <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
                   <div className="glass-card" style={{ padding: '20px', flex: '1 1 200px', border: 'none' }}>
                      <h4 style={{ color: '#f43f5e', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '1rem' }}><Zap className="w-4 h-4" /> Priority Gaps</h4>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        <div style={{ padding: '12px', background: 'white', borderRadius: '8px', border: '1px solid rgba(0,0,0,0.05)', fontSize: '0.85rem', fontWeight: 600 }}>TypeScript (High Demand)</div>
                        <div style={{ padding: '12px', background: 'white', borderRadius: '8px', border: '1px solid rgba(0,0,0,0.05)', fontSize: '0.85rem', fontWeight: 600 }}>Docker & CI/CD</div>
                      </div>
                   </div>
                   
                   <div className="glass-card" style={{ padding: '20px', flex: '1 1 200px', border: 'none' }}>
                      <h4 style={{ color: '#10b981', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '1rem' }}><CheckCircle2 className="w-4 h-4" /> Strong Areas</h4>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        <div style={{ padding: '12px', background: 'white', borderRadius: '8px', border: '1px solid rgba(0,0,0,0.05)', fontSize: '0.85rem', fontWeight: 600 }}>React.js Ecosystem</div>
                        <div style={{ padding: '12px', background: 'white', borderRadius: '8px', border: '1px solid rgba(0,0,0,0.05)', fontSize: '0.85rem', fontWeight: 600 }}>Node.js & Express</div>
                      </div>
                   </div>
                </div>

              </div>
            </div>
            
            {/* Decorative background for mockup */}
            <div style={{ position: 'absolute', top: '-10%', right: '-10%', width: '120%', height: '120%', background: 'radial-gradient(circle, rgba(249,115,22,0.15) 0%, transparent 70%)', zIndex: 1, borderRadius: '50%' }}></div>
          </motion.div>

        </div>
      </section>

      {/* Features Section */}
      <section className="section" style={{ background: 'linear-gradient(to bottom, #ffffff, var(--bg-color))', borderTop: '1px solid rgba(0,0,0,0.04)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '60px' }}>
            <h2 style={{ fontSize: '3rem', marginBottom: '16px' }}>Core <span className="gradient-text">Capabilities</span></h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1.125rem' }}>Everything you need to systematically improve your employability.</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px' }}>
            {features.map((feature, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="glass-card" 
                style={{ padding: '40px', background: '#ffffff' }}
              >
                <div style={{ marginBottom: '24px', background: 'rgba(249,115,22,0.08)', display: 'inline-flex', padding: '16px', borderRadius: '16px', border: '1px solid rgba(249,115,22,0.1)' }}>
                  {feature.icon}
                </div>
                <h3 style={{ fontSize: '1.25rem', marginBottom: '12px' }}>{feature.title}</h3>
                <p style={{ color: 'var(--text-secondary)' }}>{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How it Works Section */}
      <section className="section">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '60px' }}>
            <h2 style={{ fontSize: '3rem', marginBottom: '16px' }}>How It <span className="gradient-text">Works</span></h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1.125rem' }}>A simple, AI-driven process to accelerate your career.</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '30px' }}>
             {steps.map((step, idx) => (
               <motion.div
                 key={idx}
                 initial={{ opacity: 0, scale: 0.9 }}
                 whileInView={{ opacity: 1, scale: 1 }}
                 viewport={{ once: true }}
                 transition={{ duration: 0.5, delay: idx * 0.1 }}
                 className="glass-card"
                 style={{ padding: '32px', textAlign: 'center', position: 'relative', overflow: 'hidden' }}
               >
                 <div style={{ position: 'absolute', top: '-10px', right: '-10px', fontSize: '6rem', fontWeight: 900, color: 'rgba(0,0,0,0.02)', lineHeight: 1 }}>
                   {step.step}
                 </div>
                 <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'var(--accent-primary)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', margin: '0 auto 20px auto', position: 'relative', zIndex: 2, boxShadow: '0 4px 10px rgba(249,115,22,0.4)' }}>
                   {idx + 1}
                 </div>
                 <h4 style={{ fontSize: '1.25rem', marginBottom: '12px', position: 'relative', zIndex: 2 }}>{step.title}</h4>
                 <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', position: 'relative', zIndex: 2 }}>{step.desc}</p>
               </motion.div>
             ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section" style={{ paddingBottom: '120px' }}>
        <div className="container">
          <div className="glass-card" style={{ padding: '80px 24px', textAlign: 'center', background: 'linear-gradient(135deg, rgba(249,115,22,0.05), rgba(251,146,60,0.1))', position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', top: '0', left: '0', right: '0', height: '4px', background: 'linear-gradient(90deg, var(--accent-primary), var(--accent-tertiary))' }}></div>
            <h2 className="cta-title" style={{ marginBottom: '24px', letterSpacing: '-0.03em' }}>Ready to get hired?</h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1.25rem', marginBottom: '40px', maxWidth: '600px', margin: '0 auto 40px auto' }}>
              Join thousands of students and career switchers who use Playtree to land their dream jobs.
            </p>
            <button className="btn-primary" style={{ padding: '18px 48px', fontSize: '1.25rem' }}>
              Start For Free Today
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ borderTop: '1px solid var(--card-border)', padding: '40px 0', textAlign: 'center', color: 'var(--text-secondary)' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '20px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <div style={{ background: 'var(--text-primary)', width: '24px', height: '24px', borderRadius: '6px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 'bold', fontSize: '10px' }}>
                PT
              </div>
              <span style={{ fontWeight: 700, color: 'var(--text-primary)' }}>Playtree</span>
            </div>
            <p style={{ fontSize: '0.9rem' }}>© 2026 Playtree. Built with 🚀 by Shlok Ranjan.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
