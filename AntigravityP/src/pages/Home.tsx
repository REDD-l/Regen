import React, { useState, useEffect, useRef } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import heroLogo from '../assets/logo-new.png';

import { BackgroundBubbles, Counter, AnimatedProgress, FadeInSection } from '../components/Common';

const Home = () => {
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    const handleEnterSite = (e: any) => {
      if (e.detail === 'home') {
        setShowContent(false);
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      setShowContent(true);
      setTimeout(() => {
        const el = document.getElementById(e.detail);
        if (el) {
          const yOffset = -80; // offset for sticky navbar
          const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
          window.scrollTo({ top: y, behavior: 'smooth' });
        }
      }, 100);
    };

    window.addEventListener('enter-site', handleEnterSite);
    return () => window.removeEventListener('enter-site', handleEnterSite);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const yOffset = -80;
      const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <>
      <Navbar />
      <BackgroundBubbles />
      
      {/* Hero Section */}
      {!showContent && (
      <section className="section hero" style={{ position: 'relative', overflow: 'hidden', paddingBottom: '2rem' }}>
        <div className="content-above-bubbles" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <div style={{ marginBottom: '1.5rem', borderRadius: '50%', overflow: 'hidden', background: 'radial-gradient(circle, rgba(255,255,255,0.18) 40%, transparent 72%)', padding: '0', display: 'inline-flex' }}>
          <img 
            src={heroLogo} 
            alt="Regen Metals Logo" 
            style={{ width: '300px', clipPath: 'circle(46%)', display: 'block' }} 
          />
        </div>
        <div className="hero-badge">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
          </svg>
          The Future of Battery Recycling
        </div>
        <h1 className="hero-title">
          Powering Tomorrow with <br />
          <span className="text-gradient">Recovered Elements.</span>
        </h1>
        <p className="hero-subtitle">
          We transform end-of-life EV batteries into high-purity, battery-grade 
          materials. Creating a sustainable, circular supply chain for the electric revolution.
        </p>
        <div className="hero-actions">
          <button 
            className="btn-primary" 
            onClick={() => {
              setShowContent(true);
              setTimeout(() => scrollTo('process'), 100);
            }}
            style={{ padding: '1rem 3rem', fontSize: '1.25rem', animation: 'pulse-glow 2s infinite' }}
          >
            Enter Regen Metals
          </button>
        </div>
        </div>
      </section>
      )}

      {showContent && (
        <div style={{ animation: 'fadeInDown 0.8s ease-out' }}>
      {/* Process Lifecycle Section */}
      <section id="process" className="section" style={{ padding: '8rem 2rem' }}>
        <div className="content-above-bubbles" style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <h2 className="section-title">The Regen <span className="text-gradient-primary">Lifecycle</span></h2>
            <p className="section-subtitle">A comprehensive, end-to-end approach to managing electric vehicle batteries.</p>
          </div>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2rem', position: 'relative' }}>
            
            {/* Step 1 */}
            <div className="lifecycle-item" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', position: 'relative' }}>
              <div className="lifecycle-circle" style={{ width: '64px', height: '64px', borderRadius: '50%', background: 'var(--primary-light)', color: '#ffffff', display: 'flex', justifyContent: 'center', alignItems: 'center', fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1.5rem', boxShadow: '0 4px 15px rgba(16, 185, 129, 0.3)' }}>1</div>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem', color: 'var(--text-main)' }}>Collection</h3>
              <p style={{ fontSize: '0.95rem', color: 'var(--text-muted)' }}>Securely gathering end-of-life battery packs from our automotive network.</p>
            </div>

            {/* Step 2 */}
            <div className="lifecycle-item" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', position: 'relative' }}>
              <div className="lifecycle-circle" style={{ width: '64px', height: '64px', borderRadius: '50%', background: 'var(--primary-light)', color: '#ffffff', display: 'flex', justifyContent: 'center', alignItems: 'center', fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1.5rem', boxShadow: '0 4px 15px rgba(16, 185, 129, 0.3)' }}>2</div>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem', color: 'var(--text-main)' }}>Testing</h3>
              <p style={{ fontSize: '0.95rem', color: 'var(--text-muted)' }}>Advanced diagnostics to assess battery health and determine the optimal pathway.</p>
            </div>

            {/* Step 3 */}
            <div className="lifecycle-item" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', position: 'relative' }}>
              <div className="lifecycle-circle" style={{ width: '64px', height: '64px', borderRadius: '50%', background: 'var(--primary-light)', color: '#ffffff', display: 'flex', justifyContent: 'center', alignItems: 'center', fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1.5rem', boxShadow: '0 4px 15px rgba(16, 185, 129, 0.3)' }}>3</div>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem', color: 'var(--text-main)' }}>Repurposing</h3>
              <p style={{ fontSize: '0.95rem', color: 'var(--text-muted)' }}>Granting viable cells a second life for stationary energy storage solutions.</p>
            </div>

            {/* Step 4 */}
            <div className="lifecycle-item" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', position: 'relative' }}>
              <div className="lifecycle-circle" style={{ width: '64px', height: '64px', borderRadius: '50%', background: 'var(--primary-light)', color: '#ffffff', display: 'flex', justifyContent: 'center', alignItems: 'center', fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1.5rem', boxShadow: '0 4px 15px rgba(16, 185, 129, 0.3)' }}>4</div>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem', color: 'var(--text-main)' }}>Deployment</h3>
              <p style={{ fontSize: '0.95rem', color: 'var(--text-muted)' }}>Integrating repurposed packs to support and stabilize the renewable grid.</p>
            </div>

            {/* Step 5 */}
            <div className="lifecycle-item" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', position: 'relative' }}>
              <div className="lifecycle-circle" style={{ width: '64px', height: '64px', borderRadius: '50%', background: 'var(--primary)', color: '#ffffff', display: 'flex', justifyContent: 'center', alignItems: 'center', fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1.5rem', boxShadow: '0 4px 15px rgba(5, 150, 105, 0.4)' }}>5</div>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem', color: 'var(--text-main)' }}>Recycling</h3>
              <p style={{ fontSize: '0.95rem', color: 'var(--text-muted)' }}>Hydrometallurgical extraction of critical metals from completely degraded cells.</p>
            </div>

          </div>
        </div>
      </section>

      {/* Why Now Section */}
      <section className="section" style={{ position: 'relative', padding: '6rem 2rem' }}>
        <div className="content-above-bubbles" style={{ maxWidth: '1100px', margin: '0 auto' }}>

          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <div className="hero-badge" style={{ margin: '0 auto 1.2rem auto' }}>Market Context</div>
            <h2 className="section-title">Why <span className="text-gradient">Now</span></h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem', marginBottom: '3rem' }}>

            {/* Statement 1 */}
            <div className="glass-panel why-now-card why-now-card--amber" style={{ padding: '2.5rem', borderTop: '4px solid #f59e0b', position: 'relative', overflow: 'hidden' }}>
              <div style={{ position: 'absolute', top: '1.2rem', right: '1.5rem', fontSize: '0.7rem', fontWeight: '700', letterSpacing: '0.1em', textTransform: 'uppercase', color: '#f59e0b', opacity: 0.7 }}>Regulation</div>
              <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>⚖️</div>
              <p style={{ fontSize: '1.1rem', color: 'var(--text-main)', lineHeight: '1.75', margin: 0 }}>
                The <strong style={{ color: '#f59e0b' }}>EU Battery Regulation</strong> is forcing manufacturers to take responsibility for end-of-life batteries.
              </p>
            </div>

            {/* Statement 2 */}
            <div className="glass-panel why-now-card why-now-card--blue" style={{ padding: '2.5rem', borderTop: '4px solid #3b82f6', position: 'relative', overflow: 'hidden' }}>
              <div style={{ position: 'absolute', top: '1.2rem', right: '1.5rem', fontSize: '0.7rem', fontWeight: '700', letterSpacing: '0.1em', textTransform: 'uppercase', color: '#3b82f6', opacity: 0.7 }}>Demand</div>
              <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>📈</div>
              <p style={{ fontSize: '1.1rem', color: 'var(--text-main)', lineHeight: '1.75', margin: 0 }}>
                At the same time, <strong style={{ color: '#3b82f6' }}>demand for critical minerals</strong> is exploding — and traditional mining cannot keep pace.
              </p>
            </div>

            {/* Statement 3 — Regen Metals positioning */}
            <div className="glass-panel why-now-card why-now-card--green" style={{ padding: '2.5rem', borderTop: '4px solid var(--primary)', background: 'rgba(16,185,129,0.06)', position: 'relative', overflow: 'hidden' }}>
              <div style={{ position: 'absolute', top: '1.2rem', right: '1.5rem', fontSize: '0.7rem', fontWeight: '700', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--primary)', opacity: 0.7 }}>Opportunity</div>
              <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>🎯</div>
              <p style={{ fontSize: '1.1rem', color: 'var(--text-main)', lineHeight: '1.75', margin: 0 }}>
                <strong className="text-gradient">Regen Metals</strong> sits at the intersection of <strong style={{ color: 'var(--primary)' }}>regulation and scarcity</strong> — turning both forces into a competitive advantage for our partners.
              </p>
            </div>

          </div>

          {/* Closing accent line */}
          <div style={{ textAlign: 'center', padding: '2rem', borderRadius: '16px', background: 'linear-gradient(135deg, rgba(16,185,129,0.08), rgba(59,130,246,0.05))', border: '1px solid rgba(16,185,129,0.2)' }}>
            <p style={{ margin: 0, fontSize: '1.2rem', fontWeight: '700', color: 'var(--text-main)', letterSpacing: '-0.01em' }}>
              The window to establish a circular supply chain is <span className="text-gradient">open right now.</span>
            </p>
          </div>

        </div>
      </section>

      {/* Trust & Certification Section */}
      <section id="trust" className="section">
        <div className="content-above-bubbles" style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <div className="hero-badge" style={{ margin: '0 auto 1.5rem auto' }}>Our Commitment</div>
            <h2 className="section-title">Uncompromising <span className="text-gradient">Standards</span></h2>
            <p className="section-subtitle">Safety and sustainability are deeply embedded in every process, ensuring we deliver more than just materials.</p>
          </div>

          <div className="trust-grid">
            {/* Safety Card */}
            <div className="trust-card">
              <div style={{ width: '80px', height: '80px', borderRadius: '24px', background: 'rgba(16, 185, 129, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '2rem' }}>
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  <polyline points="9 11 11 13 15 9" />
                </svg>
              </div>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '1.25rem', color: 'var(--text-main)' }}>Operational Safety</h3>
              <p style={{ color: 'var(--text-muted)', lineHeight: '1.6', fontSize: '1.05rem' }}>
                Advanced hazard mitigation protocols for high-voltage battery handling, compliant with global **ISO 45001** standards for workplace excellence.
              </p>
            </div>

            {/* Eco Card */}
            <div className="trust-card">
              <div style={{ width: '80px', height: '80px', borderRadius: '24px', background: 'rgba(16, 185, 129, 0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '2rem' }}>
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8h-2c0-2.67-.67-4.67-2-6-1.33 1.33-2 3.33-2 6h2c0 2.67.67 4.1.67 4.1S16.33 22 13 22c-3.33 0-4.5-2.5-4.5-2.5S10 16 13 16" />
                </svg>
              </div>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '1.25rem', color: 'var(--text-main)' }}>Ecological Stewardship</h3>
              <p style={{ color: 'var(--text-muted)', lineHeight: '1.6', fontSize: '1.05rem' }}>
                A strict zero-waste philosophy and **ISO 14001** audited processes that ensure minimum environmental impact and maximum resource recovery.
              </p>
            </div>

            {/* Quality Card */}
            <div className="trust-card">
              <div style={{ width: '80px', height: '80px', borderRadius: '24px', background: 'rgba(16, 185, 129, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '2rem' }}>
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
                </svg>
              </div>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '1.25rem', color: 'var(--text-main)' }}>Certified Quality</h3>
              <p style={{ color: 'var(--text-muted)', lineHeight: '1.6', fontSize: '1.05rem' }}>
                Full batch traceability and **R2v3** certified downstream partners, providing consistent battery-grade materials to global manufacturers.
              </p>
            </div>
          </div>

          {/* Certification Badges */}
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '3rem', opacity: 0.6, paddingTop: '2rem', borderTop: '1px solid rgba(0,0,0,0.05)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontWeight: '600', color: 'var(--text-main)' }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>
              ISO 9001
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontWeight: '600', color: 'var(--text-main)' }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>
              ISO 14001
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontWeight: '600', color: 'var(--text-main)' }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>
              ISO 45001
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontWeight: '600', color: 'var(--text-main)' }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>
              R2v3 Certified
            </div>
          </div>
        </div>
      </section>

      {/* Impact Dashboard Section with Blending */}
      <div className="blend-to-dark" style={{ height: '15vh', marginTop: '-15vh', position: 'relative', zIndex: 2 }}></div>
      <section className="section dark-section" style={{ padding: '8rem 2rem' }}>
        <div className="content-above-bubbles" style={{ maxWidth: '1200px', margin: '0 auto', textAlign: 'center' }}>
          <h2 style={{ fontSize: '3rem', marginBottom: '1rem', color: '#ffffff' }}>Our Global <span style={{ color: 'rgba(0,0,0,0.6)' }}>Impact</span></h2>
          <p style={{ fontSize: '1.25rem', maxWidth: '600px', margin: '0 auto 4rem auto', opacity: 0.9 }}>
            Measurable results driving the transition to zero-emission transportation and a sustainable future.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
            <div style={{ background: 'rgba(255, 255, 255, 0.15)', backdropFilter: 'blur(10px)', padding: '2.5rem 2rem', borderRadius: '24px', border: '1px solid rgba(255, 255, 255, 0.3)', boxShadow: '0 10px 30px -10px rgba(0,0,0,0.2)' }}>
              <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1rem' }}>
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
                  <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
                </svg>
              </div>
              <h3 style={{ fontSize: '3.5rem', fontWeight: '700', margin: '0 0 0.5rem 0' }}>
                <Counter target={125} suffix="K+" duration={1200} />
              </h3>
              <p style={{ fontSize: '1.1rem', margin: 0, fontWeight: '500', opacity: 0.9 }}>EV Batteries Recycled</p>
            </div>
            
            <div style={{ background: 'rgba(255, 255, 255, 0.15)', backdropFilter: 'blur(10px)', padding: '2.5rem 2rem', borderRadius: '24px', border: '1px solid rgba(255, 255, 255, 0.3)', boxShadow: '0 10px 30px -10px rgba(0,0,0,0.2)' }}>
              <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1rem' }}>
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.2-1.1.5l-1.3 2.6c-.2.5 0 1 .5 1.3L9 14l-3 3-3-1-3 1 2.5 4.5L7 24l3-3 1-3 3.5 6c.3.5.8.7 1.3.5l2.6-1.3c.3-.2.6-.6.5-1.1z" />
                </svg>
              </div>
              <h3 style={{ fontSize: '3.5rem', fontWeight: '700', margin: '0 0 0.5rem 0' }}>
                <Counter target={45000} duration={1200} />
              </h3>
              <p style={{ fontSize: '1.1rem', margin: 0, fontWeight: '500', opacity: 0.9 }}>Metric Tons CO₂ Prevented</p>
            </div>

            <div style={{ background: 'rgba(255, 255, 255, 0.15)', backdropFilter: 'blur(10px)', padding: '2.5rem 2rem', borderRadius: '24px', border: '1px solid rgba(255, 255, 255, 0.3)', boxShadow: '0 10px 30px -10px rgba(0,0,0,0.2)' }}>
              <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1rem' }}>
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  <polyline points="9 11 11 13 15 9" />
                </svg>
              </div>
              <h3 style={{ fontSize: '3.5rem', fontWeight: '700', margin: '0 0 0.5rem 0' }}>
                <Counter target={99.8} suffix="%" decimals={1} duration={1200} />
              </h3>
              <p style={{ fontSize: '1.1rem', margin: 0, fontWeight: '500', opacity: 0.9 }}>Material Purity Rate</p>
            </div>
          </div>
        </div>
      </section>
      <div className="blend-from-dark" style={{ height: '15vh', position: 'relative', zIndex: 2 }}></div>
      {/* Market Evolution Section */}
      <section id="market-stats" className="section">
        <div className="content-above-bubbles" style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '4rem', alignItems: 'center' }}>
            
            {/* EV Growth Column */}
            <div>
              <div className="hero-badge" style={{ marginBottom: '1rem', background: 'rgba(16, 185, 129, 0.1)', color: 'var(--primary)' }}>
                Market Trends
              </div>
              <h2 className="section-title" style={{ textAlign: 'left', fontSize: '2.5rem', marginBottom: '1.5rem' }}>
                The <span className="text-gradient">EV Revolution</span> <br />
                in Numbers
              </h2>
              <p className="section-subtitle" style={{ textAlign: 'left', margin: '0 0 2rem 0', maxWidth: '100%' }}>
                In just two decades, electric mobility has transformed from a niche concept into a global standard.
              </p>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1.5rem', borderLeft: '4px solid var(--primary)' }}>
                  <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)', width: '60px' }}><Counter target={2005} duration={2000} /></div>
                  <div>
                    <div style={{ fontSize: '1.5rem', fontWeight: '700', color: 'var(--text-main)' }}><Counter target={1700} duration={3000} /></div>
                    <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Global EV Stock</div>
                  </div>
                </div>
                
                <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1.5rem', borderLeft: '4px solid var(--primary)', transform: 'translateX(10px)' }}>
                  <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)', width: '60px' }}><Counter target={2024} duration={2000} /></div>
                  <div>
                    <div style={{ fontSize: '1.5rem', fontWeight: '700', color: 'var(--text-main)' }}><Counter target={58000000} duration={3000} /></div>
                    <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Global EV Fleet</div>
                  </div>
                </div>

                <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1.5rem', borderLeft: '4px solid var(--secondary)', transform: 'translateX(20px)' }}>
                  <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)', width: '60px' }}><Counter target={2025} duration={2000} /></div>
                  <div>
                    <div style={{ fontSize: '1.5rem', fontWeight: '700', color: 'var(--primary)' }}>1 in <Counter target={4} duration={1500} /></div>
                    <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>New Cars Sold are Electric</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Recycling Efficiency Column */}
            <div className="glass-panel" style={{ padding: '3rem', background: '#ffffff', boxShadow: '0 20px 50px rgba(0,0,0,0.05)', borderRadius: '32px' }}>
              <h3 style={{ fontSize: '1.75rem', marginBottom: '2rem', color: 'var(--text-main)' }}>Circularity Efficiency</h3>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                    <span style={{ fontWeight: '600' }}>Collection Rate</span>
                    <span style={{ color: 'var(--primary)', fontWeight: '700' }}><Counter target={95} suffix="%" /></span>
                  </div>
                  <div style={{ height: '8px', background: '#f1f5f9', borderRadius: '4px', overflow: 'hidden' }}>
                    <AnimatedProgress targetWidth={95} />
                  </div>
                </div>

                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                    <span style={{ fontWeight: '600' }}>Li Recovery Potential</span>
                    <span style={{ color: 'var(--primary)', fontWeight: '700' }}><Counter target={90} suffix="%" /></span>
                  </div>
                  <div style={{ height: '8px', background: '#f1f5f9', borderRadius: '4px', overflow: 'hidden' }}>
                    <AnimatedProgress targetWidth={90} />
                  </div>
                </div>

                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                    <span style={{ fontWeight: '600' }}>Co/Ni/Mn Recovery</span>
                    <span style={{ color: 'var(--primary)', fontWeight: '700' }}><Counter target={98} suffix="%" /></span>
                  </div>
                  <div style={{ height: '8px', background: '#f1f5f9', borderRadius: '4px', overflow: 'hidden' }}>
                    <AnimatedProgress targetWidth={98} />
                  </div>
                </div>
              </div>

              <div style={{ marginTop: '3rem', padding: '1.5rem', background: 'rgba(16, 185, 129, 0.05)', borderRadius: '16px', fontSize: '0.9rem', color: 'var(--text-muted)', border: '1px dashed var(--primary-light)' }}>
                <strong>Pro-Tip:</strong> Regen Metals utilizes advanced hydrometallurgical processes to reach these maximum theoretical recovery limits.
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* What We Do Section */}
      <section id="about" className="section">
        <div className="content-above-bubbles">
        <h2 className="section-title">Driving the <span className="text-gradient">Circular Economy</span></h2>
        <p className="section-subtitle">
          At Regen Metals, we bridge the gap between end-of-life electric vehicles and the future of sustainable energy storage. We recover critical materials from used EV batteries to supply the next generation of manufacturing.
        </p>

        <div className="process-grid">
          <div className="glass-panel process-card">
            <div className="process-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
              </svg>
            </div>
            <h3 className="process-title">Securing Supply Chains</h3>
            <p className="process-desc">
              By harvesting materials domestically from spent batteries, we reduce dependence on vulnerable global supply chains and volatile raw material markets.
            </p>
          </div>

          <div className="glass-panel process-card">
            <div className="process-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                 <path d="M21.21 15.89A10 10 0 1 1 8 2.83" />
                 <path d="M22 12A10 10 0 0 0 12 2v10z" />
              </svg>
            </div>
            <h3 className="process-title">Zero-Mining Impact</h3>
            <p className="process-desc">
              We provide a sustainable alternative. Every ton of material we recover is a ton that doesn't need to be extracted from the earth, preserving our natural ecosystems.
            </p>
          </div>

          <div className="glass-panel process-card">
            <div className="process-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
              </svg>
            </div>
            <h3 className="process-title">Battery-Grade Purity</h3>
            <p className="process-desc">
              Our advanced recovery operations ensure that the metals we supply meet or exceed the rigorous purity standards required for new high-performance EV batteries.
            </p>
          </div>
        </div>
        </div>
      </section>

      {/* Revenue Model Section */}
      <section className="section" style={{ position: 'relative' }}>
        <div className="content-above-bubbles" style={{ maxWidth: '1100px', margin: '0 auto' }}>

          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <h2 className="section-title">How We <span className="text-gradient">Make Money</span></h2>
            <p className="section-subtitle">
              Regen Metals operates a multi-stream B2B revenue model built on three core pillars.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>

            {/* Pillar 1 */}
            <FadeInSection delay={0}>
            <div className="glass-panel" style={{ padding: '2.5rem', position: 'relative', overflow: 'hidden', borderTop: '4px solid var(--primary)', height: '100%' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.4rem' }}>
                <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(16,185,129,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="7" width="20" height="14" rx="2" ry="2"/>
                    <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>
                  </svg>
                </div>
                <div>
                  <div style={{ fontSize: '0.75rem', fontWeight: '700', color: 'var(--primary)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '0.2rem' }}>Pillar 01</div>
                  <h3 style={{ margin: 0, fontSize: '1.25rem', color: 'var(--text-main)' }}>Processing Fees</h3>
                </div>
              </div>
              <p style={{ color: 'var(--text-muted)', lineHeight: '1.75', margin: 0 }}>
                We charge automotive OEMs, fleet operators, and recyclers for safe and compliant battery disposal and processing — turning end-of-life obligations into a managed, auditable service.
              </p>
            </div>
            </FadeInSection>

            {/* Pillar 2 */}
            <FadeInSection delay={200}>
            <div className="glass-panel" style={{ padding: '2.5rem', position: 'relative', overflow: 'hidden', borderTop: '4px solid #3b82f6', height: '100%' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.4rem' }}>
                <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(59,130,246,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="12" y1="1" x2="12" y2="23"/>
                    <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
                  </svg>
                </div>
                <div>
                  <div style={{ fontSize: '0.75rem', fontWeight: '700', color: '#3b82f6', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '0.2rem' }}>Pillar 02</div>
                  <h3 style={{ margin: 0, fontSize: '1.25rem', color: 'var(--text-main)' }}>Sale of Recovered Materials</h3>
                </div>
              </div>
              <p style={{ color: 'var(--text-muted)', lineHeight: '1.75', margin: 0 }}>
                We generate revenue by selling battery-grade lithium, cobalt, nickel, and manganese back into the supply chain — certified, independently assayed, and ready for immediate industrial use.
              </p>
            </div>
            </FadeInSection>

            {/* Pillar 3 */}
            <FadeInSection delay={400}>
            <div className="glass-panel" style={{ padding: '2.5rem', position: 'relative', overflow: 'hidden', borderTop: '4px solid #f59e0b', height: '100%' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.4rem' }}>
                <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(245,158,11,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                    <circle cx="9" cy="7" r="4"/>
                    <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
                    <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
                  </svg>
                </div>
                <div>
                  <div style={{ fontSize: '0.75rem', fontWeight: '700', color: '#f59e0b', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '0.2rem' }}>Pillar 03</div>
                  <h3 style={{ margin: 0, fontSize: '1.25rem', color: 'var(--text-main)' }}>Closed-Loop Partnerships</h3>
                </div>
              </div>
              <p style={{ color: 'var(--text-muted)', lineHeight: '1.75', margin: 0 }}>
                We establish long-term contracts with manufacturers, providing recycled materials at stable, predictable prices while securing recurring battery inflows — creating mutual value for both sides of the loop.
              </p>
            </div>
            </FadeInSection>

          </div>

          {/* Summary callout */}
          <div style={{ marginTop: '3rem', borderRadius: '16px', border: '1px solid rgba(16,185,129,0.2)', background: 'linear-gradient(135deg, rgba(16,185,129,0.06) 0%, rgba(59,130,246,0.04) 100%)', padding: '2.5rem' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-start', gap: '2rem', justifyContent: 'space-between' }}>
              <div style={{ flex: 1, minWidth: '280px' }}>
                <p style={{ margin: '0 0 1.2rem', color: 'var(--text-muted)', lineHeight: '1.7' }}>
                  This dual-revenue model allows Regen Metals to monetize both:
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', marginBottom: '1.4rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', background: 'rgba(16,185,129,0.12)', border: '1px solid rgba(16,185,129,0.25)', borderRadius: '999px', padding: '0.3rem 0.9rem', fontSize: '0.85rem', fontWeight: '600', color: 'var(--primary)', whiteSpace: 'nowrap' }}>
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>
                      the input
                    </span>
                    <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>battery waste</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', background: 'rgba(59,130,246,0.1)', border: '1px solid rgba(59,130,246,0.25)', borderRadius: '999px', padding: '0.3rem 0.9rem', fontSize: '0.85rem', fontWeight: '600', color: '#3b82f6', whiteSpace: 'nowrap' }}>
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>
                      the output
                    </span>
                    <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>refined materials</span>
                  </div>
                </div>
                <p style={{ margin: 0, fontWeight: '700', fontSize: '1.05rem', color: 'var(--text-main)' }}>
                  Creating a highly scalable and capital-efficient circular business.
                </p>
              </div>
              <a href="/partner" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.6rem', background: 'var(--primary)', color: '#fff', fontWeight: '600', padding: '0.8rem 1.6rem', borderRadius: '999px', textDecoration: 'none', whiteSpace: 'nowrap', fontSize: '0.95rem', alignSelf: 'center' }}>
                Start a Recycling Partnership
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
              </a>
            </div>
          </div>

        </div>
      </section>

      {/* Quality Assurance Section */}
      <section id="quality" className="section">
        <div className="content-above-bubbles">
        <div style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto' }}>
          <h2 className="section-title">Uncompromising <span className="text-gradient">Quality</span></h2>
          <p className="section-subtitle">
            Our commitment to quality means our recycled materials perform identically to newly mined elements. We deliver certified, battery-grade products you can trust.
          </p>
        </div>
        
        <div className="process-grid" style={{ marginTop: '3rem' }}>
          <div className="glass-panel process-card" style={{ background: '#ffffff' }}>
            <div className="process-icon" style={{ borderColor: 'var(--primary-light)' }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                <polyline points="22 4 12 14.01 9 11.01" />
              </svg>
            </div>
            <h3 className="process-title">Battery-Grade Certified</h3>
            <p className="process-desc">
              Every batch undergoes strict multi-stage purification processes ensuring &gt;99.5% purity, meeting the exact specifications of top-tier EV battery manufacturers.
            </p>
          </div>
          <div className="glass-panel process-card" style={{ background: '#ffffff' }}>
            <div className="process-icon" style={{ borderColor: 'var(--primary-light)' }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="16" x2="12" y2="12" />
                <line x1="12" y1="8" x2="12.01" y2="8" />
              </svg>
            </div>
            <h3 className="process-title">Rigorous Lab Testing</h3>
            <p className="process-desc">
              Our in-house analytical laboratories utilize advanced ICP-OES technologies to perform continuous quality control monitoring at every stage of recovery.
            </p>
          </div>
          <div className="glass-panel process-card" style={{ background: '#ffffff' }}>
            <div className="process-icon" style={{ borderColor: 'var(--primary-light)' }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              </svg>
            </div>
            <h3 className="process-title">Consistent Reliability</h3>
            <p className="process-desc">
              By maintaining a highly controlled closed-loop process, we deliver a stable, uniform product that matches the performance geometry of virgin materials.
            </p>
          </div>
        </div>
        </div>
      </section>

      {/* Materials Section */}
      <section id="materials" className="section">
        <div className="content-above-bubbles">
        <h2 className="section-title">Recovered <span className="text-gradient">Materials</span></h2>
        <p className="section-subtitle">
          We provide battery-grade precursor materials ready to be synthesized straight back into new lithium-ion cathodes.
        </p>

        <div className="materials-grid">
          
          <div className="glass-panel material-card">
            <div className="material-symbol">
              <span className="symbol-number">3</span>
              Li
            </div>
            <div className="material-info">
              <h3 className="material-title">Lithium Carbonate</h3>
              <p className="material-desc">Battery-grade (99.5% purity) material essential for modern high-performance cathodes.</p>
            </div>
          </div>

          <div className="glass-panel material-card">
            <div className="material-symbol">
              <span className="symbol-number">27</span>
              Co
            </div>
            <div className="material-info">
              <h3 className="material-title">Cobalt Sulfate</h3>
              <p className="material-desc">Ethically recovered cobalt ensuring supply chain stability and high-energy density cells.</p>
            </div>
          </div>

          <div className="glass-panel material-card">
            <div className="material-symbol">
              <span className="symbol-number">28</span>
              Ni
            </div>
            <div className="material-info">
              <h3 className="material-title">Nickel Sulfate</h3>
              <p className="material-desc">Premium quality nickel critical for high-range EV applications avoiding pristine mining.</p>
            </div>
          </div>

          <div className="glass-panel material-card">
            <div className="material-symbol">
              <span className="symbol-number">25</span>
              Mn
            </div>
            <div className="material-info">
              <h3 className="material-title">Manganese Sulfate</h3>
              <p className="material-desc">Affordable, safe, and stable element recovered for NMC chemistry cell production.</p>
            </div>
          </div>

        </div>
        </div>
      </section>

      {/* Use Cases Section */}
      <section id="applications" className="section">
        <div className="content-above-bubbles" style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <h2 className="section-title">End-Market <span className="text-gradient">Applications</span></h2>
            <p className="section-subtitle">Our precursor materials seamlessly re-enter the supply chain across diverse, high-growth industries.</p>
          </div>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
            
            <div className="glass-panel application-card" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem', borderTop: '4px solid var(--primary)' }}>
              <div style={{ background: 'var(--primary-light)', color: '#ffffff', width: '48px', height: '48px', borderRadius: '12px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M14 16H9m10 0h3v-3.15a1 1 0 0 0-.84-.99L16 11l-2.7-3.6a2 2 0 0 0-1.6-.8H4a2 2 0 0 0-2 2v7h2" />
                  <circle cx="7" cy="16" r="2" />
                  <circle cx="17" cy="16" r="2" />
                </svg>
              </div>
              <h3 style={{ fontSize: '1.25rem', color: 'var(--text-main)', margin: 0 }}>Electric Vehicles</h3>
              <p style={{ fontSize: '0.95rem', color: 'var(--text-muted)', margin: 0 }}>
                Closing the loop for OEMs by supplying localized, premium grade cathode materials for next-generation EV platforms.
              </p>
            </div>

            <div className="glass-panel application-card" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem', borderTop: '4px solid var(--secondary)' }}>
              <div style={{ background: 'var(--secondary)', color: '#ffffff', width: '48px', height: '48px', borderRadius: '12px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                  <line x1="12" y1="8" x2="12" y2="16" />
                  <line x1="8" y1="12" x2="16" y2="12" />
                </svg>
              </div>
              <h3 style={{ fontSize: '1.25rem', color: 'var(--text-main)', margin: 0 }}>Energy Storage Systems</h3>
              <p style={{ fontSize: '0.95rem', color: 'var(--text-muted)', margin: 0 }}>
                Providing reliable precursor components for large-scale utility grid storage and residential battery solutions.
              </p>
            </div>

            <div className="glass-panel application-card" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem', borderTop: '4px solid #3b82f6' }}>
              <div style={{ background: '#3b82f6', color: '#ffffff', width: '48px', height: '48px', borderRadius: '12px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
                  <line x1="12" y1="18" x2="12.01" y2="18" />
                </svg>
              </div>
              <h3 style={{ fontSize: '1.25rem', color: 'var(--text-main)', margin: 0 }}>Consumer Electronics</h3>
              <p style={{ fontSize: '0.95rem', color: 'var(--text-muted)', margin: 0 }}>
                Serving the massive demand for lithium and cobalt in smartphones, laptops, and smart home appliances.
              </p>
            </div>

            <div className="glass-panel application-card" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem', borderTop: '4px solid #f59e0b' }}>
              <div style={{ background: '#f59e0b', color: '#ffffff', width: '48px', height: '48px', borderRadius: '12px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="3" />
                  <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
                </svg>
              </div>
              <h3 style={{ fontSize: '1.25rem', color: 'var(--text-main)', margin: 0 }}>Advanced Manufacturing</h3>
              <p style={{ fontSize: '0.95rem', color: 'var(--text-muted)', margin: 0 }}>
                Supplying essential rare earth and critical elements for aerospace, defense, and high-tech industrial manufacturing.
              </p>
            </div>

          </div>
        </div>
      </section>


      {/* Our Story / History Section */}
      <section className="section" style={{ position: 'relative' }}>
        <div className="content-above-bubbles" style={{ maxWidth: '1200px', margin: '0 auto' }}>

          {/* Header */}
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <h2 className="section-title">Our <span className="text-gradient">Story</span></h2>
            <p className="section-subtitle">
              Born in the heart of Europe, built for the future of clean energy.
            </p>
          </div>

          {/* Main layout: intro card + timeline */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '3rem', alignItems: 'start' }}>

            {/* Left: Identity card */}
            <div className="glass-panel" style={{ padding: '3rem', position: 'relative', overflow: 'hidden' }}>
              {/* Subtle spinning accent */}
              <div className="animate-spin-slow" style={{ position: 'absolute', top: '-40px', right: '-40px', opacity: 0.06 }}>
                <svg width="180" height="180" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="46" stroke="var(--primary-light)" strokeWidth="1" fill="none" strokeDasharray="8 4" />
                </svg>
              </div>

              {/* Location badge */}
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.6rem', background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.25)', borderRadius: '999px', padding: '0.4rem 1rem', marginBottom: '1.8rem' }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
                </svg>
                <span style={{ fontSize: '0.85rem', color: 'var(--primary)', fontWeight: '600' }}>Bremen, Germany</span>
              </div>

              <h3 style={{ fontSize: '1.7rem', marginBottom: '1.2rem', lineHeight: '1.3' }}>
                Rethinking What Happens<br/>
                <span className="text-gradient">After the Battery Dies</span>
              </h3>
              <p style={{ color: 'var(--text-muted)', lineHeight: '1.8', marginBottom: '1.5rem' }}>
                Regen Metals was founded in <strong style={{ color: 'var(--text-main)' }}>2024</strong> in Bremen, Germany — a city with deep roots in engineering and logistics — with a single conviction: that the materials inside an end-of-life EV battery are too valuable and too environmentally critical to be wasted.
              </p>
              <p style={{ color: 'var(--text-muted)', lineHeight: '1.8', marginBottom: '1.5rem' }}>
                We set out to build Europe's most transparent and efficient battery recycling operation. From day one we partnered with industrial operators, automotive suppliers, and logistics specialists across the European Union to create a genuinely closed-loop supply chain.
              </p>
              <p style={{ color: 'var(--text-muted)', lineHeight: '1.8' }}>
                Today we work with a growing network of <strong style={{ color: 'var(--text-main)' }}>industrial partners across the EU</strong> — helping them meet their Scope 3 targets, comply with the EU Battery Regulation, and secure access to domestically recovered critical minerals.
              </p>
            </div>

            {/* Right: Timeline */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
              {[
                {
                  year: '2024',
                  quarter: 'Q1',
                  title: 'Company Founded',
                  desc: 'Regen Metals incorporated in Bremen, Germany. Core engineering team assembled; initial R&D partnerships established with two European universities.',
                  accent: 'var(--primary)',
                },
                {
                  year: '2024',
                  quarter: 'Q2',
                  title: 'First EU Industrial Partnerships',
                  desc: 'Signed framework agreements with automotive suppliers and battery logistics operators across Germany, the Netherlands, and France.',
                  accent: 'var(--secondary)',
                },
                {
                  year: '2024',
                  quarter: 'Q3',
                  title: 'Pilot Processing Facility',
                  desc: 'Launched a pilot hydrometallurgical processing line achieving 95 %+ lithium recovery rates from NMC and LFP chemistries.',
                  accent: '#3b82f6',
                },
                {
                  year: '2024',
                  quarter: 'Q4',
                  title: 'EU Battery Regulation Certification',
                  desc: 'Achieved full compliance with the EU Battery Regulation. Began supplying certified battery-grade precursor materials to OEM partners.',
                  accent: '#f59e0b',
                },
                {
                  year: '2025',
                  quarter: 'Now',
                  title: 'Scaling Across Europe',
                  desc: 'Expanding capacity and our EU partner network. Strategic discussions under way for additional processing sites in Scandinavia and Southern Europe.',
                  accent: 'var(--primary)',
                },
              ].map((item, i, arr) => (
                <div key={i} style={{ display: 'flex', gap: '1.5rem', position: 'relative' }}>
                  {/* Vertical line + dot */}
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flexShrink: 0 }}>
                    <div style={{ width: '14px', height: '14px', borderRadius: '50%', background: item.accent, marginTop: '1.6rem', flexShrink: 0, boxShadow: `0 0 8px ${item.accent}` }} />
                    {i < arr.length - 1 && (
                      <div style={{ width: '2px', flex: 1, background: `linear-gradient(to bottom, ${item.accent}55, transparent)`, marginTop: '4px', minHeight: '40px' }} />
                    )}
                  </div>
                  {/* Content */}
                  <div className="glass-panel" style={{ padding: '1.4rem 1.6rem', marginBottom: '1.2rem', flex: 1, borderLeft: `3px solid ${item.accent}` }}>
                    <div style={{ display: 'flex', gap: '0.6rem', alignItems: 'center', marginBottom: '0.5rem' }}>
                      <span style={{ fontSize: '0.75rem', fontWeight: '700', color: item.accent, background: `${item.accent}18`, padding: '0.2rem 0.6rem', borderRadius: '999px' }}>{item.year} · {item.quarter}</span>
                    </div>
                    <h4 style={{ margin: '0 0 0.4rem', fontSize: '1.05rem', color: 'var(--text-main)' }}>{item.title}</h4>
                    <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-muted)', lineHeight: '1.6' }}>{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom stat strip */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem', marginTop: '4rem' }}>
            {[
              { value: '2024', label: 'Year Founded', icon: '📅' },
              { value: 'Bremen', label: 'Headquarters, Germany', icon: '🏭' },
              { value: 'EU-wide', label: 'Industrial Partner Network', icon: '🤝' },
              { value: '95%+', label: 'Lithium Recovery Rate', icon: '⚡' },
            ].map((stat, i) => (
              <div key={i} className="glass-panel" style={{ padding: '1.8rem', textAlign: 'center' }}>
                <div style={{ fontSize: '1.8rem', marginBottom: '0.5rem' }}>{stat.icon}</div>
                <div style={{ fontSize: '1.6rem', fontWeight: '800', color: 'var(--primary)', marginBottom: '0.3rem' }}>{stat.value}</div>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{stat.label}</div>
              </div>
            ))}
          </div>

        </div>
      </section>

      <Footer />
        </div>
      )}
    </>
  );
};

export default Home;
