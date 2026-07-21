'use client';

import { COM_URL, AI_URL } from '@/lib/constants';

export default function Footer() {
  return (
    <footer
      style={{
        background: 'rgba(2, 10, 5, 0.4)',
        backdropFilter: 'blur(10px)',
        borderTop: '1px solid rgba(32,201,151,0.15)',
        padding: '96px 0 48px',
      }}
    >
      <div
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '0 32px',
        }}
      >
        {/* ━━━ UPPER GRID ━━━ */}
        <div className="footer-grid" style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
          gap: '64px' 
        }}>
          {/* COLUMN 1 — Brand */}
          <div style={{ flex: '1 1 300px' }}>
            <div
              style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 800,
                fontSize: '14px',
                letterSpacing: '0.28em',
                color: 'white',
              }}
            >
              AXOTRIX
            </div>
            <p
              style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 400,
                fontSize: '13px',
                color: 'rgba(255,255,255,0.5)',
                marginTop: '12px',
                lineHeight: 1.6,
                whiteSpace: 'pre-line',
              }}
            >
              {'Precision Agriculture. Smart Livestock. Connected Farms.'}
            </p>

            {/* Ecosystem indicator */}
            <div
              style={{
                display: 'flex',
                gap: '8px',
                marginTop: '20px',
                alignItems: 'center',
              }}
            >
              <div
                style={{
                  width: '8px',
                  height: '8px',
                  borderRadius: '50%',
                  background: '#40c057',
                  boxShadow: '0 0 10px #40c057',
                }}
              />
              <span
                style={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: 300,
                  fontSize: '11px',
                  letterSpacing: '0.15em',
                  color: 'rgba(255,255,255,0.5)',
                  textTransform: 'uppercase'
                }}
              >
                The IoT & AgriTech Division
              </span>
            </div>

            {/* SECP badge */}
            <div
              style={{
                marginTop: '24px',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: '8px',
                padding: '8px 12px',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
              }}
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="rgba(255,255,255,0.4)"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              </svg>
              <span
                style={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: 300,
                  fontSize: '11px',
                  letterSpacing: '0.15em',
                  color: 'rgba(255,255,255,0.4)',
                }}
              >
                SECP Registered • Pakistan
              </span>
            </div>
          </div>

          <style dangerouslySetInnerHTML={{__html: `
            .footer-heading {
              font-family: var(--font-display);
              font-weight: 700;
              font-size: 11px;
              letter-spacing: 0.2em;
              color: white;
              margin-bottom: 24px;
            }
            .footer-links {
              display: flex;
              flex-direction: column;
              gap: 16px;
            }
            .footer-links a {
              font-family: var(--font-display);
              font-weight: 400;
              font-size: 14px;
              color: rgba(255,255,255,0.5);
              text-decoration: none;
              transition: color 0.2s;
            }
            .footer-links a:hover {
              color: #40c057;
            }
            .footer-bottom-links a {
              color: rgba(255,255,255,0.3);
              text-decoration: none;
              transition: color 0.2s;
            }
            .footer-bottom-links a:hover {
              color: white;
            }
            .footer-bottom-links span {
              color: rgba(255,255,255,0.15);
            }
          `}} />

          {/* COLUMN 2 — Company */}
          <div>
            <h4 className="footer-heading">COMPANY</h4>
            <div className="footer-links">
              <a href="#solutions">Solutions</a>
              <a href="#field-reports">Field Reports</a>
              <a href="#how-it-works">How It Works</a>
              <a href="#contact">Contact</a>
              <a href="#">Careers</a>
            </div>
          </div>

          {/* COLUMN 3 — Ecosystem */}
          <div>
            <h4 className="footer-heading">ECOSYSTEM</h4>
            <div className="footer-links">
              <a href={COM_URL}>Axotrix Solutions ↗</a>
              <a href={AI_URL}>Axotrix Intelligence ↗</a>
              <a href="#">Developer Community</a>
              <a href="#">Open Source</a>
            </div>
          </div>

          {/* COLUMN 4 — Connect */}
          <div>
            <h4 className="footer-heading">CONNECT</h4>
            <div className="footer-links">
              <a href="#" target="_blank">LinkedIn ↗</a>
              <a href="#" target="_blank">GitHub ↗</a>
              <a href="#" target="_blank">Twitter/X ↗</a>
              <a href="mailto:hello@axotrix.io">
                hello@axotrix.io
              </a>
            </div>
          </div>
        </div>

        {/* ━━━ BOTTOM BAR ━━━ */}
        <div
          className="footer-bottom"
          style={{
            borderTop: '1px solid rgba(255,255,255,0.07)',
            marginTop: '72px',
            paddingTop: '28px',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            gap: '16px'
          }}
        >
          <div
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '12px',
              color: 'rgba(255,255,255,0.3)',
            }}
          >
            © 2026 Axotrix Systems (Pvt) Ltd.
          </div>
          <div
            className="footer-bottom-links"
            style={{
              display: 'flex',
              gap: '16px',
              fontFamily: 'var(--font-display)',
              fontSize: '12px',
            }}
          >
            <a href="#">Privacy Policy</a>
            <span>·</span>
            <a href="#">Terms of Service</a>
            <span>·</span>
            <a href="#">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
