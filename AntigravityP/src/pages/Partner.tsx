import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { BackgroundBubbles, Counter, FadeInSection } from '../components/Common';

const Partner = () => {
  return (
    <>
      <Navbar />
      <BackgroundBubbles />
      
      <div style={{ animation: 'fadeInDown 0.8s ease-out' }}>
        {/* Hero Section */}
        <section className="section" style={{ paddingTop: '140px', textAlign: 'center' }}>
          <div className="content-above-bubbles" style={{ maxWidth: '1000px', margin: '0 auto' }}>
            <div className="hero-badge" style={{ margin: '0 auto 1.5rem auto' }}>Global Partnerships</div>
            <h1 className="hero-title" style={{ fontSize: '4rem', marginBottom: '1.5rem' }}>
              Building the <span className="text-gradient">Circular Economy</span> Together
            </h1>
            <p className="hero-subtitle" style={{ margin: '0 auto 3rem auto' }}>
              We partner with industry leaders to transform battery waste into strategic resources, 
              securing supply chains and reducing environmental footprints.
            </p>
          </div>
        </section>

        {/* Strategic Verticals */}
        <section className="section" style={{ paddingTop: '0' }}>
          <div className="content-above-bubbles" style={{ maxWidth: '1200px', margin: '0 auto' }}>
            <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
              <h2 className="section-title">Industries We <span className="text-gradient">Serve</span></h2>
              <p className="section-subtitle">Tailored recovery and supply solutions for every sector of the energy transition.</p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2.5rem' }}>
              <FadeInSection delay={0}>
                <div className="glass-panel" style={{ padding: '3rem', borderTop: '4px solid var(--primary)', height: '100%' }}>
                  <div style={{ background: 'rgba(16, 185, 129, 0.1)', width: '64px', height: '64px', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem' }}>
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="2">
                      <path d="M14 16H9m10 0h3v-3.15a1 1 0 0 0-.84-.99L16 11l-2.7-3.6a2 2 0 0 0-1.6-.8H4a2 2 0 0 0-2 2v7h2" />
                      <circle cx="7" cy="16" r="2" /><circle cx="17" cy="16" r="2" />
                    </svg>
                  </div>
                  <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: 'var(--text-main)' }}>Automotive OEMs</h3>
                  <p style={{ color: 'var(--text-muted)', lineHeight: '1.6' }}>
                    End-to-end battery lifecycle management for electric vehicle manufacturers. From recall logistics to closed-loop material returns for new cell production.
                  </p>
                </div>
              </FadeInSection>

              <FadeInSection delay={200}>
                <div className="glass-panel" style={{ padding: '3rem', borderTop: '4px solid var(--secondary)', height: '100%' }}>
                  <div style={{ background: 'rgba(5, 150, 105, 0.1)', width: '64px', height: '64px', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem' }}>
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--secondary)" strokeWidth="2">
                      <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                      <line x1="12" y1="8" x2="12" y2="16" /><line x1="8" y1="12" x2="16" y2="12" />
                    </svg>
                  </div>
                  <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: 'var(--text-main)' }}>Energy Companies</h3>
                  <p style={{ color: 'var(--text-muted)', lineHeight: '1.6' }}>
                    Supporting grid-scale energy storage providers with high-purity lithium and cobalt precursors, and second-life battery deployment strategies.
                  </p>
                </div>
              </FadeInSection>

              <FadeInSection delay={400}>
                <div className="glass-panel" style={{ padding: '3rem', borderTop: '4px solid #3b82f6', height: '100%' }}>
                  <div style={{ background: 'rgba(59, 130, 246, 0.1)', width: '64px', height: '64px', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem' }}>
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" strokeWidth="2">
                      <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
                    </svg>
                  </div>
                  <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: 'var(--text-main)' }}>Industrial Sector</h3>
                  <p style={{ color: 'var(--text-muted)', lineHeight: '1.6' }}>
                    Supplying specialty manufacturers with rare earth elements and critical minerals for aerospace, defense, and high-tech industrial applications.
                  </p>
                </div>
              </FadeInSection>
            </div>
          </div>
        </section>

        {/* Dark Blended Section: Strategic Value */}
        <div className="blend-to-dark" style={{ height: '15vh', marginTop: '0', position: 'relative', zIndex: 2 }}></div>
        <section className="section dark-section" style={{ padding: '8rem 2rem' }}>
          <div className="content-above-bubbles" style={{ maxWidth: '1200px', margin: '0 auto' }}>
            <div style={{ textAlign: 'center', marginBottom: '5rem' }}>
              <h2 style={{ fontSize: '3rem', marginBottom: '1.5rem', color: '#ffffff' }}>Strategic <span style={{ color: 'rgba(255,255,255,0.5)' }}>Value</span></h2>
              <p style={{ fontSize: '1.25rem', maxWidth: '700px', margin: '0 auto', opacity: 0.9 }}>
                Partnering with Regen Metals provides measurable economic and environmental advantages for your business.
              </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '3rem' }}>
              <div style={{ textAlign: 'center' }}>
                <h4 style={{ fontSize: '1.5rem', color: 'var(--primary-light)', marginBottom: '1rem' }}>Cost Reduction</h4>
                <p style={{ opacity: 0.8, lineHeight: '1.6' }}>Our advanced recovery processes allow for competitive pricing models that hedge against the volatility of raw mining commodities.</p>
              </div>
              <div style={{ textAlign: 'center' }}>
                <h4 style={{ fontSize: '1.5rem', color: 'var(--primary-light)', marginBottom: '1rem' }}>Waste Management</h4>
                <p style={{ opacity: 0.8, lineHeight: '1.6' }}>Fully audited, zero-liability battery disposal. We handle all compliance and regulatory hurdles for your EV waste infrastructure.</p>
              </div>
              <div style={{ textAlign: 'center' }}>
                <h4 style={{ fontSize: '1.5rem', color: 'var(--primary-light)', marginBottom: '1rem' }}>Sustainable Supply</h4>
                <p style={{ opacity: 0.8, lineHeight: '1.6' }}>Dramatically reduce your Scope 3 emissions by integrating recycled, ethically sourced materials back into your manufacturing chain.</p>
              </div>
            </div>

            {/* Partner Profitability Callout */}
            <div style={{
              marginTop: '4rem',
              borderRadius: '20px',
              border: '1px solid rgba(16,185,129,0.25)',
              background: 'rgba(16,185,129,0.06)',
              padding: '2.5rem 3rem',
            }}>
              <p style={{ fontSize: '1.15rem', color: 'rgba(255,255,255,0.85)', lineHeight: '1.7', marginBottom: '2rem' }}>
                For our partners, working with Regen Metals is often{' '}
                <span style={{ color: 'var(--primary-light)', fontWeight: '700' }}>more profitable than traditional disposal</span>:
              </p>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem' }}>
                {[
                  { icon: '↓', label: 'Lower waste handling costs' },
                  { icon: '€', label: 'Revenue share from recovered materials' },
                  { icon: '⟳', label: 'Reduced exposure to raw material price volatility' },
                  { icon: '✓', label: 'Compliance with EU regulations without internal investment' },
                ].map((item, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.9rem', background: 'rgba(255,255,255,0.04)', borderRadius: '12px', padding: '1rem 1.2rem', border: '1px solid rgba(16,185,129,0.15)' }}>
                    <span style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'rgba(16,185,129,0.18)', color: 'var(--primary-light)', fontWeight: '800', fontSize: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      {item.icon}
                    </span>
                    <span style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.95rem', lineHeight: '1.5', paddingTop: '0.35rem' }}>{item.label}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="glass-panel" style={{ marginTop: '5rem', background: 'rgba(255,255,255,0.05)', padding: '3rem', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
              {/* Spinning Decorative Elements */}
              <div className="animate-spin-slow" style={{ position: 'absolute', top: '-50px', right: '-50px', opacity: 0.1 }}>
                <svg width="200" height="200" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="45" stroke="var(--primary-light)" strokeWidth="1" fill="none" strokeDasharray="10 5" />
                </svg>
              </div>
              <div className="animate-spin-slow" style={{ position: 'absolute', bottom: '-80px', left: '-80px', opacity: 0.05, animationDirection: 'reverse' }}>
                <svg width="300" height="300" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="48" stroke="var(--primary-light)" strokeWidth="0.5" fill="none" strokeDasharray="30 10" />
                </svg>
              </div>

              <h3 style={{ fontSize: '1.75rem', marginBottom: '1.5rem', position: 'relative', zIndex: 1 }}>Circular Economy Programs</h3>
              <p style={{ maxWidth: '800px', margin: '0 auto 2rem auto', opacity: 0.9 }}>
                We design custom circularity programs for enterprise partners, ensuring that 100% of your operational battery waste is redirected back into your own production inputs.
              </p>
              <div style={{ display: 'flex', justifyContent: 'center', gap: '3rem', flexWrap: 'wrap' }}>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: '2.5rem', fontWeight: '700' }}><Counter target={100} suffix="%" /></div>
                  <div style={{ fontSize: '0.9rem', opacity: 0.7 }}>Diversion Rate</div>
                </div>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: '2.5rem', fontWeight: '700' }}><Counter target={40} suffix="%" /></div>
                  <div style={{ fontSize: '0.9rem', opacity: 0.7 }}>CO₂ Savings</div>
                </div>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: '2.5rem', fontWeight: '700' }}><Counter target={25} suffix="%" /></div>
                  <div style={{ fontSize: '0.9rem', opacity: 0.7 }}>Supply Continuity</div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <div className="blend-from-dark" style={{ height: '15vh', position: 'relative', zIndex: 2 }}></div>

        {/* Case Study Section */}
        <section className="section">
          <div className="content-above-bubbles" style={{ maxWidth: '1200px', margin: '0 auto' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '4rem', alignItems: 'center' }}>
              <div className="glass-panel" style={{ padding: '0', overflow: 'hidden', borderRadius: '32px', boxShadow: '0 30px 60px -20px rgba(0,0,0,0.1)' }}>
                <div style={{ height: '300px', background: 'linear-gradient(135deg, var(--primary), var(--secondary))', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <svg width="120" height="120" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="1">
                    <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
                  </svg>
                </div>
                <div style={{ padding: '2.5rem' }}>
                  <div className="hero-badge" style={{ marginBottom: '1rem', background: 'rgba(16, 185, 129, 0.1)', color: 'var(--primary)' }}>Featured Case Study</div>
                  <h3 style={{ fontSize: '1.75rem', marginBottom: '1rem' }}>Global OEM Closed-Loop Integration</h3>
                  <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem', lineHeight: '1.6' }}>
                    In 2024, Regen Metals successfully integrated a full closed-loop recovery system for a leading European automotive group. 
                    We now manage 100% of their end-of-life battery logistics across 12 countries.
                  </p>
                  <div style={{ display: 'flex', gap: '2rem' }}>
                    <div>
                      <div style={{ fontWeight: '700', fontSize: '1.25rem' }}>14,000+</div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Packs Processed</div>
                    </div>
                    <div>
                      <div style={{ fontWeight: '700', fontSize: '1.25rem' }}>99.2%</div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Purity Achieved</div>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h2 className="section-title" style={{ textAlign: 'left' }}>Proven <span className="text-gradient">Performance</span></h2>
                <p className="section-subtitle" style={{ textAlign: 'left', margin: '0 0 2rem 0' }}>
                  Our partnerships aren't just contractual; they are operational successes that redefine how industries handle raw material procurement.
                </p>
                <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                  <li style={{ display: 'flex', gap: '1rem' }}>
                    <div style={{ width: '24px', height: '24px', borderRadius: '50%', background: 'var(--primary-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg>
                    </div>
                    <div><strong>Seamless Logistics:</strong> Proprietary tracking for hazardous material transport.</div>
                  </li>
                  <li style={{ display: 'flex', gap: '1rem' }}>
                    <div style={{ width: '24px', height: '24px', borderRadius: '50%', background: 'var(--primary-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg>
                    </div>
                    <div><strong>Regulatory Shield:</strong> 100% compliance with EU and US battery disposal mandates.</div>
                  </li>
                  <li style={{ display: 'flex', gap: '1rem' }}>
                    <div style={{ width: '24px', height: '24px', borderRadius: '50%', background: 'var(--primary-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg>
                    </div>
                    <div><strong>Data Transparency:</strong> Real-time sustainability reporting for your ESG audits.</div>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Inquiry Form Section */}
        <section id="partnership-form" className="section" style={{ backgroundColor: 'rgba(16, 185, 129, 0.02)' }}>
          <div className="content-above-bubbles" style={{ maxWidth: '800px', margin: '0 auto' }}>
            <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
              <h2 className="section-title">Inquire for <span className="text-gradient">Partnership</span></h2>
              <p className="section-subtitle" style={{ marginBottom: '0.5rem' }}>Let's discuss how Regen Metals can integrate with your strategic goals.</p>
              <p style={{ fontSize: '1.2rem', color: 'var(--secondary)', fontWeight: '600', animation: 'fadeInDown 1s ease-out' }}>Interested? Then contact us below.</p>
            </div>

            <div className="glass-panel" style={{ padding: '4rem', background: '#ffffff' }}>
              <form style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }} onSubmit={(e) => e.preventDefault()}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <label style={{ fontSize: '0.875rem', fontWeight: '600' }}>Company Name</label>
                    <input type="text" placeholder="Acme Automotive" style={{ padding: '1rem', borderRadius: '12px', border: '1px solid var(--glass-border)', background: '#f8fafc', outline: 'none' }} />
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <label style={{ fontSize: '0.875rem', fontWeight: '600' }}>Industry Vertical</label>
                    <select style={{ padding: '1rem', borderRadius: '12px', border: '1px solid var(--glass-border)', background: '#f8fafc', outline: 'none' }}>
                      <option>Automotive OEM</option>
                      <option>Energy Storage</option>
                      <option>Industrial Manufacturing</option>
                      <option>Logistics / Waste Mgmt</option>
                      <option>Other</option>
                    </select>
                  </div>
                </div>
                
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <label style={{ fontSize: '0.875rem', fontWeight: '600' }}>Contact Name</label>
                    <input type="text" placeholder="John Smith" style={{ padding: '1rem', borderRadius: '12px', border: '1px solid var(--glass-border)', background: '#f8fafc', outline: 'none' }} />
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <label style={{ fontSize: '0.875rem', fontWeight: '600' }}>Email Address</label>
                    <input type="email" placeholder="john@acme.com" style={{ padding: '1rem', borderRadius: '12px', border: '1px solid var(--glass-border)', background: '#f8fafc', outline: 'none' }} />
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  <label style={{ fontSize: '0.875rem', fontWeight: '600' }}>Collaboration Interest</label>
                  <textarea placeholder="Briefly describe your interest (e.g., closed-loop programs, material sourcing, waste management infrastructure)" rows={5} style={{ padding: '1rem', borderRadius: '12px', border: '1px solid var(--glass-border)', background: '#f8fafc', outline: 'none', resize: 'vertical' }}></textarea>
                </div>

                <button type="submit" className="btn-primary" style={{ padding: '1.25rem', fontSize: '1.1rem', marginTop: '1rem' }}>
                  Submit Strategic Inquiry
                </button>
              </form>
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </>
  );
};

export default Partner;
