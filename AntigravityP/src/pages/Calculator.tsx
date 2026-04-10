import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const Calculator = () => {
  const [batteryCount, setBatteryCount] = useState<number | ''>(10);

  // Estimates per average EV battery (~80kWh pack)
  // These are illustrative metrics intended to showcase impact.
  const lithiumBase = 8;  // kg per pack
  const cobaltBase  = 14; // kg per pack
  const nickelBase  = 35; // kg per pack
  const co2Base     = 1.8; // metric tons CO2 offset

  // Indicative spot prices (EUR/kg) — illustrative estimates
  const lithiumPricePerKg = 12;  // battery-grade Li₂CO₃ ~€12/kg
  const cobaltPricePerKg  = 28;  // CoSO₄ ~€28/kg
  const nickelPricePerKg  = 16;  // NiSO₄ ~€16/kg

  const count = typeof batteryCount === 'number' ? Math.max(0, batteryCount) : 0;

  const estimatedRevenue =
    count * lithiumBase * lithiumPricePerKg +
    count * cobaltBase  * cobaltPricePerKg  +
    count * nickelBase  * nickelPricePerKg;

  return (
    <>
      <Navbar />
      
      <section className="section" style={{ paddingTop: '120px', minHeight: 'calc(100vh - 120px)' }}>
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          <h1 className="hero-title" style={{ fontSize: '3.5rem', marginBottom: '1rem', textAlign: 'center' }}>
            Recycling <span className="text-gradient-primary">Impact Simulator</span>
          </h1>
          <p className="section-subtitle" style={{ textAlign: 'center', marginBottom: '3rem' }}>
            See the direct environmental and supply-chain benefits of partnering with Regen Metals. Enter the volume of EV batteries to project your recovered materials.
          </p>

          <div className="glass-panel" style={{ padding: '3rem', display: 'flex', flexDirection: 'column', gap: '3rem' }}>
            
            {/* Input Section */}
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
              <label style={{ fontSize: '1.25rem', fontWeight: '600', color: 'var(--text-main)' }}>
                End-of-Life EV Batteries to Process:
              </label>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <input 
                  type="number" 
                  min="0"
                  value={batteryCount} 
                  onChange={(e) => setBatteryCount(e.target.value ? parseInt(e.target.value) : '')}
                  style={{ 
                    padding: '1rem 1.5rem', 
                    fontSize: '1.5rem', 
                    borderRadius: '12px', 
                    border: '2px solid var(--primary-light)', 
                    background: '#ffffff', 
                    color: 'var(--text-main)', 
                    width: '200px', 
                    textAlign: 'center',
                    fontFamily: 'inherit',
                    outline: 'none',
                    boxShadow: '0 4px 15px rgba(16, 185, 129, 0.1)'
                  }} 
                />
                <span style={{ fontSize: '1.25rem', fontWeight: '500', color: 'var(--text-muted)' }}>Packs</span>
              </div>
            </div>

            <hr style={{ border: 'none', borderTop: '1px solid var(--glass-border)' }} />

            {/* Results Section */}
            <div>
              <h2 style={{ fontSize: '1.5rem', textAlign: 'center', marginBottom: '2rem', color: 'var(--text-main)' }}>
                Projected Recovery Yield
              </h2>
              
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem' }}>
                
                {/* Lithium */}
                <div style={{ backgroundColor: 'rgba(16, 185, 129, 0.05)', borderRadius: '16px', padding: '1.5rem', border: '1px solid var(--glass-border)', textAlign: 'center' }}>
                  <h3 style={{ fontSize: '2.5rem', fontWeight: '700', color: 'var(--primary)', marginBottom: '0.25rem' }}>
                    {(count * lithiumBase).toLocaleString()} <span style={{ fontSize: '1rem' }}>kg</span>
                  </h3>
                  <p style={{ fontWeight: '600', color: 'var(--text-main)', margin: '0' }}>Lithium Carbonate</p>
                  <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>Battery-grade purity recovered</p>
                </div>

                {/* Cobalt */}
                <div style={{ backgroundColor: 'rgba(16, 185, 129, 0.05)', borderRadius: '16px', padding: '1.5rem', border: '1px solid var(--glass-border)', textAlign: 'center' }}>
                  <h3 style={{ fontSize: '2.5rem', fontWeight: '700', color: 'var(--primary)', marginBottom: '0.25rem' }}>
                    {(count * cobaltBase).toLocaleString()} <span style={{ fontSize: '1rem' }}>kg</span>
                  </h3>
                  <p style={{ fontWeight: '600', color: 'var(--text-main)', margin: '0' }}>Cobalt Sulfate</p>
                  <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>Conflict-free local sourcing</p>
                </div>

                {/* Nickel */}
                <div style={{ backgroundColor: 'rgba(16, 185, 129, 0.05)', borderRadius: '16px', padding: '1.5rem', border: '1px solid var(--glass-border)', textAlign: 'center' }}>
                  <h3 style={{ fontSize: '2.5rem', fontWeight: '700', color: 'var(--primary)', marginBottom: '0.25rem' }}>
                    {(count * nickelBase).toLocaleString()} <span style={{ fontSize: '1rem' }}>kg</span>
                  </h3>
                  <p style={{ fontWeight: '600', color: 'var(--text-main)', margin: '0' }}>Nickel Sulfate</p>
                  <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>Preventing pristine mining</p>
                </div>

                {/* CO2 Offset */}
                <div style={{ backgroundColor: '#10b981', color: '#ffffff', borderRadius: '16px', padding: '1.5rem', border: '1px solid var(--primary)', textAlign: 'center', boxShadow: '0 8px 25px -5px rgba(16, 185, 129, 0.4)' }}>
                  <h3 style={{ fontSize: '2.5rem', fontWeight: '700', marginBottom: '0.25rem' }}>
                    {(count * co2Base).toLocaleString(undefined, { maximumFractionDigits: 1 })} <span style={{ fontSize: '1rem' }}>Tons</span>
                  </h3>
                  <p style={{ fontWeight: '600', margin: '0' }}>CO₂ Emissions Offset</p>
                  <p style={{ fontSize: '0.875rem', opacity: '0.9', marginTop: '0.5rem' }}>Equivalent avoided emissions</p>
                </div>

              </div>
            </div>

            {/* Estimated Revenue Value */}
            <div style={{
              borderRadius: '16px',
              background: 'linear-gradient(135deg, rgba(16,185,129,0.12) 0%, rgba(5,150,105,0.08) 100%)',
              border: '2px solid rgba(16,185,129,0.35)',
              padding: '2rem 2.5rem',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '1rem',
            }}>
              <div>
                <p style={{ margin: '0 0 0.3rem', fontSize: '0.85rem', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--primary)' }}>
                  Estimated Revenue Value
                </p>
                <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                  Based on indicative spot prices for recovered Li, Co &amp; Ni
                </p>
              </div>
              <div style={{ textAlign: 'right' }}>
                <span style={{ fontSize: '3rem', fontWeight: '800', color: 'var(--primary)', lineHeight: 1, letterSpacing: '-0.02em' }}>
                  €{estimatedRevenue.toLocaleString('de-DE')}
                </span>
                <p style={{ margin: '0.2rem 0 0', fontSize: '0.8rem', color: 'var(--text-muted)' }}>indicative estimate</p>
              </div>
            </div>

            <div style={{ textAlign: 'center', marginTop: '1rem' }}>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
                *Estimates are based on standard 80kWh battery packs. Actual yields depend on specific cell chemistry and state of health.
              </p>
              <button onClick={() => window.location.href='/partner'} className="btn-primary">
                Turn This Into Reality
              </button>
            </div>

          </div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default Calculator;
