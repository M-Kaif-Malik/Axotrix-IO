'use client';

import dynamic from 'next/dynamic';
import { motion } from 'framer-motion';
import FarmWidget from '@/components/ui/FarmWidget';

// Dynamically import the FieldMap background to avoid SSR canvas issues
const FieldMap = dynamic(() => import('@/components/canvas/FieldMap'), {
  ssr: false,
});

export default function Hero() {
  return (
    <section style={{ minHeight: '100vh', position: 'relative', overflow: 'hidden' }}>

      {/* LAYER 0 — FieldMap Background */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 0 }}>
        <FieldMap />
      </div>

      {/* LAYER 1 — Gradient Overlays */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 1,
          pointerEvents: 'none',
          background: 'linear-gradient(to right, rgba(5,3,20,0.9) 0%, rgba(5,3,20,0.5) 50%, rgba(5,3,20,0.7) 100%)'
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: '250px',
          zIndex: 1,
          pointerEvents: 'none',
          background: 'linear-gradient(to top, rgba(5,3,20,0.95) 0%, transparent 100%)'
        }}
      />

      {/* LAYER 2 — Content */}
      <div className="hero-content">
        <style>{`
          .hero-content {
            position: relative;
            z-index: 5;
            max-width: 1200px;
            margin: 0 auto;
            padding: 120px 32px 80px 32px;
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            min-height: 100vh;
            gap: 60px;
          }
          @media (max-width: 768px) {
            .hero-content {
              padding-top: 140px;
              gap: 50px;
            }
          }
        `}</style>

        {/* LEFT COLUMN */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          style={{ flex: '1 1 min(100%, 320px)', display: 'flex', flexDirection: 'column' }}
        >
          {/* Eyebrow */}
          <div
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 500,
              fontSize: '10px',
              letterSpacing: '0.35em',
              color: '#40c057',
              textTransform: 'uppercase',
              marginBottom: '20px'
            }}
          >
            AXOTRIX SYSTEMS · CONNECTED HARDWARE & EDGE
          </div>

          {/* H1 */}
          <h1
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 800,
              fontSize: 'clamp(40px, 5vw, 68px)',
              letterSpacing: '-0.03em',
              lineHeight: 1.08,
              color: 'white',
              whiteSpace: 'pre-line'
            }}
          >
            {'Connected Infrastructure.\nReal-Time Intelligence.'}
          </h1>

          {/* Sub */}
          <p
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 400,
              fontSize: '16px',
              color: 'rgba(255,255,255,0.5)',
              maxWidth: '430px',
              lineHeight: 1.72,
              marginTop: '18px'
            }}
          >
            From custom edge sensor hardware to real-time cloud analytics — we engineer reliable IoT systems for industrial, commercial, and agricultural operations.
          </p>

          {/* CTA row */}
          <div style={{ marginTop: '28px', display: 'flex', gap: '16px', alignItems: 'center', flexWrap: 'wrap' }}>
            <a
              href="#farm"
              style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 700,
                fontSize: '12px',
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
                padding: '12px 28px',
                borderRadius: '8px',
                background: 'linear-gradient(135deg, #20c997 0%, #40c057 100%)',
                color: '#050314',
                border: 'none',
                boxShadow: '0 0 30px rgba(32,201,151,0.4)',
                cursor: 'pointer',
                textDecoration: 'none',
                transition: 'all 0.2s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = '0 0 50px rgba(64,192,87,0.55)';
                e.currentTarget.style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = '0 0 30px rgba(32,201,151,0.4)';
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              Live Telemetry Demo
            </a>

            <a
              href="mailto:io@axotrix.io"
              style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 600,
                fontSize: '12px',
                textTransform: 'uppercase',
                background: 'transparent',
                color: 'rgba(255,255,255,0.4)',
                border: 'none',
                cursor: 'pointer',
                textDecoration: 'none',
                transition: 'color 0.2s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = 'white';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = 'rgba(255,255,255,0.4)';
              }}
            >
              Contact Hardware Team →
            </a>
          </div>



        </motion.div>

        {/* RIGHT COLUMN */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          style={{ flex: '1 1 min(100%, 320px)', width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}
          id="farm"
        >
          <FarmWidget />

          <div
            style={{
              marginTop: '10px',
              textAlign: 'center',
              fontFamily: 'var(--font-display)',
              fontWeight: 400,
              fontSize: '9px',
              letterSpacing: '0.18em',
              color: 'rgba(255,255,255,0.18)'
            }}
          >
            LIVE FIELD DATA  ·  PUNJAB AGRI MONITORING NETWORK
          </div>
        </motion.div>

      </div>

      {/* SCROLL HINT */}
      <div
        style={{
          position: 'absolute',
          bottom: '24px',
          left: '50%',
          transform: 'translateX(-50%)',
          fontFamily: 'var(--font-display)',
          fontWeight: 400,
          fontSize: '9px',
          letterSpacing: '0.3em',
          color: 'rgba(255,255,255,0.18)',
          zIndex: 5
        }}
      >
        ↓ EXPLORE SOLUTIONS
      </div>

    </section>
  );
}
