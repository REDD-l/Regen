import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { BackgroundBubbles } from '../components/Common';

const faqs = [
  {
    question: 'What types of batteries does Regen Metals process?',
    answer: 'We specialise in lithium-ion battery chemistries including NMC, LFP, and NCA — the most common chemistries found in electric vehicles, grid storage systems, and consumer electronics. We also process nickel-metal hydride (NiMH) packs on a case-by-case basis.'
  },
  {
    question: 'How do I arrange a battery pick-up or shipment?',
    answer: 'Simply fill in the contact form below or email us at logistics@regenmetals.com. Our operations team will assess your battery type, volume, and location, then arrange compliant transportation — including UN 38.3-certified packaging if required.'
  },
  {
    question: 'Are your processes compliant with environmental regulations?',
    answer: 'Yes. All Regen Metals facilities operate in full compliance with EPA, EU Battery Directive, and ISO 14001 environmental management standards. We provide a full chain-of-custody audit trail for every batch processed.'
  },
  {
    question: 'What recovered materials do you offer for resale or partnership?',
    answer: 'We produce battery-grade lithium carbonate, cobalt sulphate, nickel sulphate, and manganese. All output materials are independently assayed and certified for purity before dispatch. Custom purity targets can be discussed during partnership scoping.'
  },
  {
    question: 'How long does the recycling process take?',
    answer: 'From receipt of your battery shipment to material certification, our standard lead time is 4–6 weeks depending on chemistry and volume. Priority processing agreements of 2–3 weeks are available for enterprise partners.'
  },
  {
    question: 'Do you offer second-life battery assessments?',
    answer: 'Yes. Before full recycling we evaluate every batch for second-life potential — repurposing for stationary grid storage where capacity still meets threshold requirements. This maximises material value and extends the useful life of your battery assets.'
  },
];

const FaqItem = ({ question, answer }: { question: string; answer: string }) => {
  const [open, setOpen] = useState(false);
  return (
    <div
      onClick={() => setOpen(o => !o)}
      style={{
        borderRadius: '12px',
        border: '1px solid var(--glass-border)',
        background: open ? 'rgba(16,185,129,0.06)' : 'rgba(255,255,255,0.03)',
        cursor: 'pointer',
        transition: 'background 0.3s',
        overflow: 'hidden',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1.4rem 1.8rem', gap: '1rem' }}>
        <span style={{ fontWeight: '600', fontSize: '1.05rem', color: 'var(--text-main)', flex: 1 }}>{question}</span>
        <span style={{
          width: '28px', height: '28px', borderRadius: '50%',
          background: open ? 'var(--primary)' : 'rgba(16,185,129,0.15)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          flexShrink: 0, transition: 'background 0.3s, transform 0.3s',
          transform: open ? 'rotate(45deg)' : 'rotate(0deg)',
          color: open ? '#fff' : 'var(--primary)', fontWeight: 700, fontSize: '1.2rem', lineHeight: 1
        }}>+</span>
      </div>
      <div style={{
        maxHeight: open ? '300px' : '0',
        overflow: 'hidden',
        transition: 'max-height 0.4s cubic-bezier(0.4,0,0.2,1)',
      }}>
        <p style={{ padding: '0 1.8rem 1.4rem', color: 'var(--text-muted)', lineHeight: '1.7', margin: 0 }}>{answer}</p>
      </div>
    </div>
  );
};

const Contact = () => {
  return (
    <>
      <Navbar />
      <BackgroundBubbles />

      {/* Hero */}
      <section className="section" style={{ paddingTop: '130px', paddingBottom: '3rem', position: 'relative' }}>
        <div className="content-above-bubbles" style={{ maxWidth: '860px', margin: '0 auto', textAlign: 'center' }}>
          <h1 className="hero-title" style={{ fontSize: '3.2rem', marginBottom: '1rem' }}>
            We're Here to <span className="text-gradient">Help</span>
          </h1>
          <p className="section-subtitle">
            Browse the questions our customers ask most often — or send us a message directly and we'll get back to you within one business day.
          </p>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section" style={{ paddingTop: '1rem', paddingBottom: '4rem', position: 'relative' }}>
        <div className="content-above-bubbles" style={{ maxWidth: '860px', margin: '0 auto' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
            <div style={{ width: '4px', height: '36px', borderRadius: '4px', background: 'linear-gradient(to bottom, var(--primary-light), var(--primary))' }} />
            <h2 style={{ fontSize: '1.9rem', margin: 0 }}>Frequently Asked <span className="text-gradient">Questions</span></h2>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
            {faqs.map((faq, i) => <FaqItem key={i} question={faq.question} answer={faq.answer} />)}
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="section" style={{ paddingTop: '1rem', paddingBottom: '4rem', position: 'relative' }}>
        <div className="content-above-bubbles" style={{ maxWidth: '860px', margin: '0 auto' }}>
          <div className="glass-panel" style={{ padding: '3rem', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{ width: '4px', height: '36px', borderRadius: '4px', background: 'linear-gradient(to bottom, var(--primary-light), var(--primary))' }} />
              <h2 style={{ fontSize: '1.9rem', margin: 0 }}>Send Us a <span className="text-gradient">Message</span></h2>
            </div>

            <form style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }} onSubmit={(e) => e.preventDefault()}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  <label style={{ fontSize: '0.875rem', fontWeight: '500' }}>First Name</label>
                  <input type="text" placeholder="Jane" style={{ padding: '0.8rem 1rem', borderRadius: '8px', border: '1px solid var(--glass-border)', background: 'rgba(255,255,255,0.5)', fontFamily: 'inherit' }} />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  <label style={{ fontSize: '0.875rem', fontWeight: '500' }}>Last Name</label>
                  <input type="text" placeholder="Doe" style={{ padding: '0.8rem 1rem', borderRadius: '8px', border: '1px solid var(--glass-border)', background: 'rgba(255,255,255,0.5)', fontFamily: 'inherit' }} />
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <label style={{ fontSize: '0.875rem', fontWeight: '500' }}>Email Address</label>
                <input type="email" placeholder="jane@example.com" style={{ padding: '0.8rem 1rem', borderRadius: '8px', border: '1px solid var(--glass-border)', background: 'rgba(255,255,255,0.5)', fontFamily: 'inherit' }} />
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <label style={{ fontSize: '0.875rem', fontWeight: '500' }}>Subject</label>
                <select style={{ padding: '0.8rem 1rem', borderRadius: '8px', border: '1px solid var(--glass-border)', background: 'rgba(255,255,255,0.5)', fontFamily: 'inherit', color: 'var(--text-main)' }}>
                  <option value="">Select a topic…</option>
                  <option>Battery Pick-up / Logistics</option>
                  <option>Material Procurement</option>
                  <option>Partnership Inquiry</option>
                  <option>Compliance & Certification</option>
                  <option>General Question</option>
                </select>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <label style={{ fontSize: '0.875rem', fontWeight: '500' }}>Your Message</label>
                <textarea placeholder="Describe your question or request in detail…" rows={5} style={{ padding: '0.8rem 1rem', borderRadius: '8px', border: '1px solid var(--glass-border)', background: 'rgba(255,255,255,0.5)', fontFamily: 'inherit', resize: 'vertical' }}></textarea>
              </div>

              <button type="submit" className="btn-primary" style={{ alignSelf: 'flex-start', marginTop: '0.5rem' }}>
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Still Have Questions CTA */}
      <section className="section" style={{ paddingTop: '1rem', paddingBottom: '6rem', position: 'relative' }}>
        <div className="content-above-bubbles" style={{ maxWidth: '860px', margin: '0 auto' }}>
          <div style={{
            borderRadius: '20px',
            border: '1px solid rgba(16,185,129,0.3)',
            background: 'linear-gradient(135deg, rgba(16,185,129,0.08) 0%, rgba(5,150,105,0.05) 100%)',
            padding: '3rem',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            gap: '2rem',
          }}>
            <div style={{ width: '60px', height: '60px', borderRadius: '50%', background: 'rgba(16,185,129,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
              </svg>
            </div>

            <div>
              <h2 style={{ fontSize: '2rem', marginBottom: '0.75rem' }}>
                Still Have <span className="text-gradient">Questions?</span>
              </h2>
              <p style={{ color: 'var(--text-muted)', lineHeight: '1.7', maxWidth: '520px', margin: '0 auto' }}>
                Our team is available Monday to Friday, 9 am – 5 pm CST. Reach us directly through any of the channels below and we'll respond within one business day.
              </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem', width: '100%', maxWidth: '640px' }}>
              {/* Email */}
              <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.75rem' }}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                  <polyline points="22,6 12,13 2,6"/>
                </svg>
                <span style={{ fontWeight: '600', color: 'var(--text-main)', fontSize: '0.9rem' }}>Email Us</span>
                <a href="mailto:support@regenmetals.com" style={{ color: 'var(--primary)', fontSize: '0.85rem', textDecoration: 'none' }}>support@regenmetals.com</a>
              </div>

              {/* Phone */}
              <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.75rem' }}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.62 2h3a2 2 0 0 1 2 1.72c.13 1 .37 1.97.72 2.9a2 2 0 0 1-.45 2.11L7.91 9.91a16 16 0 0 0 6 6l.97-1.0a2 2 0 0 1 2.11-.45c.93.35 1.9.59 2.9.72A2 2 0 0 1 22 16.92z"/>
                </svg>
                <span style={{ fontWeight: '600', color: 'var(--text-main)', fontSize: '0.9rem' }}>Call Us</span>
                <a href="tel:+18005550199" style={{ color: 'var(--primary)', fontSize: '0.85rem', textDecoration: 'none' }}>+1 (800) 555-0199</a>
              </div>

              {/* Hours */}
              <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.75rem' }}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10"/>
                  <polyline points="12 6 12 12 16 14"/>
                </svg>
                <span style={{ fontWeight: '600', color: 'var(--text-main)', fontSize: '0.9rem' }}>Office Hours</span>
                <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem', lineHeight: '1.5', textAlign: 'center' }}>Mon – Fri<br/>9 am – 5 pm CST</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default Contact;
