'use client';

import { motion } from 'framer-motion';

export default function HowItWorks() {
  return (
    <section id="how-it-works" style={{ padding: '60px 0', position: 'relative', zIndex: 10 }}>
      
      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: '80px', padding: '0 24px' }}>
        <div 
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 700,
            fontSize: '11px',
            letterSpacing: '0.3em',
            color: '#20c997',
            textTransform: 'uppercase',
            marginBottom: '16px'
          }}
        >
          THE PROCESS
        </div>
        <h2 
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 800,
            fontSize: 'clamp(36px, 4.5vw, 56px)',
            color: 'white',
            letterSpacing: '-0.025em',
            lineHeight: 1.1,
          }}
        >
          Sense. Analyze. Act.
        </h2>
        <p
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 400,
            fontSize: '16px',
            color: 'rgba(255,255,255,0.45)',
            marginTop: '16px',
          }}
        >
          Three steps between your farm and its intelligence layer.
        </p>
      </div>

      {/* Grid */}
      <div 
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '24px',
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '0 32px',
          position: 'relative'
        }}
      >
        {/* Connection Line (Desktop) */}
        <div 
          style={{
            position: 'absolute',
            top: '120px',
            left: '16%',
            right: '16%',
            height: '1px',
            background: 'linear-gradient(90deg, transparent, rgba(64,192,87,0.3) 50%, transparent)',
            zIndex: 0,
            pointerEvents: 'none',
            display: 'none' // We can use media queries to show on desktop
          }}
          className="lg:block" // Assumes Tailwind is active for display: block on large screens
        />

        {/* STEP 1 */}
        <div className="how-step" style={{ background: 'rgba(2,10,5,0.6)', backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '24px', padding: '48px 40px', position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '56px', color: 'rgba(64,192,87,0.25)', lineHeight: 1 }}>
            01
          </div>
          <div style={{ width: '32px', height: '2px', background: '#40c057', marginTop: '24px', marginBottom: '24px' }} />
          <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '22px', color: 'white', marginBottom: '16px' }}>
            Deploy & Sense
          </h3>
          <p style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: '14px', color: 'rgba(255,255,255,0.5)', lineHeight: 1.72, flex: 1 }}>
            Weather-proof IoT sensors go into your soil, on your livestock, and across your machinery. They measure everything: moisture, temperature, movement, vibration, pH, and more — continuously, day and night.
          </p>
          <div style={{ fontWeight: 500, fontSize: '13px', color: '#40c057', margin: '20px 0' }}>
            Result: Complete sensor coverage of your farm.
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '12px' }}>
            {['Soil Sensors', 'GPS Collars', 'Weather Stations'].map(tag => (
              <span key={tag} style={{ border: '1px solid rgba(64,192,87,0.6)', padding: '4px 12px', borderRadius: '20px', color: 'rgba(64,192,87,0.8)', fontSize: '10px', fontFamily: 'var(--font-display)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* STEP 2 */}
        <div className="how-step" style={{ background: 'rgba(2,10,5,0.6)', backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '24px', padding: '48px 40px', position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '56px', background: 'linear-gradient(135deg, rgba(64,192,87,0.8) 0%, rgba(32,201,151,0.2) 100%)', WebkitBackgroundClip: 'text', color: 'transparent', lineHeight: 1 }}>
            02
          </div>
          <div style={{ width: '32px', height: '2px', background: 'linear-gradient(90deg, #40c057, #20c997)', marginTop: '24px', marginBottom: '24px' }} />
          <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '22px', color: 'white', marginBottom: '16px' }}>
            AI Analyzes
          </h3>
          <p style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: '14px', color: 'rgba(255,255,255,0.5)', lineHeight: 1.72, flex: 1 }}>
            Your data flows to Axotrix's AI engine. It compares readings against crop science databases, historical patterns, and real-time weather to identify threats, predict failures, and recommend actions — before you need to act.
          </p>
          <div style={{ fontWeight: 500, fontSize: '13px', color: '#20c997', margin: '20px 0' }}>
            Result: Threats identified before they become losses.
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '12px' }}>
            {['Crop AI', 'Disease Detection', 'Predictive Models'].map(tag => (
              <span key={tag} style={{ border: '1px solid rgba(32,201,151,0.6)', padding: '4px 12px', borderRadius: '20px', color: 'rgba(32,201,151,0.8)', fontSize: '10px', fontFamily: 'var(--font-display)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* STEP 3 */}
        <div className="how-step" style={{ background: 'rgba(2,10,5,0.6)', backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '24px', padding: '48px 40px', position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '56px', color: 'rgba(32,201,151,0.25)', lineHeight: 1 }}>
            03
          </div>
          <div style={{ width: '32px', height: '2px', background: '#20c997', marginTop: '24px', marginBottom: '24px' }} />
          <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '22px', color: 'white', marginBottom: '16px' }}>
            Act Intelligently
          </h3>
          <p style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: '14px', color: 'rgba(255,255,255,0.5)', lineHeight: 1.72, flex: 1 }}>
            Alerts reach you instantly. Irrigation triggers automatically. Maintenance teams get work orders before machines fail. Your farm stops being reactive and starts being proactive.
          </p>
          <div style={{ fontWeight: 500, fontSize: '13px', color: '#20c997', margin: '20px 0' }}>
            Result: Your farm operates smarter, not harder.
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '12px' }}>
            {['Auto Irrigation', 'Instant Alerts', 'Smart Scheduling'].map(tag => (
              <span key={tag} style={{ border: '1px solid rgba(32,201,151,0.5)', padding: '4px 12px', borderRadius: '20px', color: 'rgba(32,201,151,0.7)', fontSize: '10px', fontFamily: 'var(--font-display)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                {tag}
              </span>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
