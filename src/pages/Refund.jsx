import React from 'react';
import { Link } from 'react-router-dom';
import logoUrl from '../assets/logo_playtree.png';

function Refund() {
  return (
    <div style={{ background: 'var(--bg-color)', minHeight: '100vh', padding: '60px 24px' }}>
      <div className="container" style={{ maxWidth: '800px', background: '#fff', padding: '60px', borderRadius: '24px', boxShadow: '0 10px 40px rgba(0,0,0,0.03)' }}>
        <Link to="/" style={{ display: 'flex', alignItems: 'center', marginBottom: '40px', overflow: 'hidden', height: '80px' }}>
          <img src={logoUrl} alt="Playtree Logo" style={{ height: '80px', transform: 'scale(3.5)', transformOrigin: 'left center' }} />
        </Link>
        <h1 style={{ fontSize: '3rem', marginBottom: '24px' }}>Refund Policy</h1>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '32px' }}>Last updated: May 2026</p>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', color: 'var(--text-primary)', lineHeight: 1.8 }}>
          <section>
            <h2 style={{ fontSize: '1.5rem', marginBottom: '12px' }}>1. General Policy</h2>
            <p>All sales are final. Due to the nature of our digital services and the immediate access to proprietary AI-generated insights, roadmaps, and test series, we do not offer refunds or credits for any purchases, partial or full, under any circumstances.</p>
          </section>
          
          <section>
            <h2 style={{ fontSize: '1.5rem', marginBottom: '12px' }}>2. Subscription Cancellations</h2>
            <p>Our Pro subscription is billed on a monthly basis. You can cancel your subscription at any time through your account settings to prevent future charges. Upon cancellation, you will retain access to Pro features until the end of your current billing cycle. No prorated refunds will be provided for canceled subscriptions.</p>
          </section>

          <section>
            <h2 style={{ fontSize: '1.5rem', marginBottom: '12px' }}>3. Exceptional Circumstances</h2>
            <p>In the rare event of significant, prolonged service outages or verifiable billing errors (such as duplicate charges), we may, at our sole discretion, issue a credit or refund. This does not constitute an obligation to provide refunds in any other situation.</p>
          </section>
        </div>
      </div>
    </div>
  );
}

export default Refund;
