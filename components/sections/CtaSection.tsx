'use client';

import React from 'react';

export default function CtaSection() {
  return (
    <section id="contact" style={{ 
      padding: '60px 0 120px 0', 
      background: 'radial-gradient(ellipse 80% 60% at 50% 50%, rgba(64,192,87,0.1) 0%, transparent 70%), transparent', 
      borderTop: '1px solid rgba(64,192,87,0.15)',
      position: 'relative',
      zIndex: 10
    }}>
      <style dangerouslySetInnerHTML={{__html: `
        .cta-container {
          max-width: 640px;
          margin: 0 auto;
          padding: 0 32px;
          text-align: center;
        }

        .cta-eyebrow {
          font-weight: 700;
          font-size: 11px;
          color: #40c057;
          letter-spacing: 0.3em;
          text-transform: uppercase;
          margin-bottom: 20px;
        }

        .cta-h2 {
          font-weight: 800;
          font-size: clamp(32px, 3.5vw, 46px);
          color: white;
          line-height: 1.1;
          letter-spacing: -0.025em;
          white-space: pre-wrap;
          margin: 0;
        }

        .cta-sub {
          font-weight: 400;
          font-size: 16px;
          color: rgba(255,255,255,0.5);
          margin-top: 18px;
          line-height: 1.7;
        }

        .cta-form {
          margin-top: 40px;
          text-align: left;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .form-row {
          display: flex;
          gap: 12px;
        }

        .cta-input {
          width: 100%;
          background: rgba(255,255,255,0.05);
          backdrop-filter: blur(4px);
          -webkit-backdrop-filter: blur(4px);
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 10px;
          padding: 12px 16px;
          font-weight: 400;
          font-size: 13px;
          color: white;
          font-family: inherit;
          transition: border-color 0.2s;
        }

        .cta-input::placeholder {
          color: rgba(255,255,255,0.22);
        }

        .cta-input:focus {
          border-color: rgba(64,192,87,0.5);
          outline: none;
        }

        .cta-textarea {
          resize: vertical;
          min-height: 100px;
        }

        .cta-submit {
          width: 100%;
          margin-top: 16px;
          font-weight: 800;
          font-size: 13px;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          padding: 14px 32px;
          border-radius: 10px;
          border: none;
          background: linear-gradient(135deg, #20c997, #40c057);
          color: #050314;
          box-shadow: 0 0 40px rgba(64,192,87,0.3);
          cursor: pointer;
          transition: all 0.2s;
          font-family: inherit;
        }

        .cta-submit:hover {
          box-shadow: 0 0 60px rgba(64,192,87,0.5);
          transform: translateY(-2px);
        }

        .cta-note {
          margin-top: 20px;
          text-align: center;
          font-weight: 400;
          font-size: 13px;
          color: rgba(255,255,255,0.3);
        }

        .cta-note a {
          color: #40c057;
          text-decoration: none;
        }

        .cta-note a:hover {
          text-decoration: underline;
        }

        @media (max-width: 500px) {
          .form-row {
            flex-direction: column;
          }
        }
      `}} />

      <div className="cta-container">
        <div className="cta-eyebrow">READY TO GROW SMARTER?</div>
        <h2 className="cta-h2">{"Your Farm Online.\nIn 48 Hours."}</h2>
        <p className="cta-sub">
          We deploy sensors, configure AI models, and give you a live dashboard of your entire farm. Most clients see water savings in the first week.
        </p>

        <form className="cta-form" action="https://formspree.io/f/your_formspree_endpoint" method="POST" onSubmit={(e) => {
          e.preventDefault();
          window.location.href = "mailto:hello@axotrix.io";
        }}>
          <div className="form-row">
            <input 
              type="text" 
              name="name"
              className="cta-input" 
              placeholder="Your Name" 
              required
            />
            <input 
              type="email" 
              name="email"
              className="cta-input" 
              placeholder="Work Email" 
              required
            />
          </div>
          <textarea 
            name="message"
            className="cta-input cta-textarea" 
            placeholder="Tell us about your farm — crop type, acreage, current challenges with irrigation, livestock, or machinery..."
            required
          />
          <button type="submit" className="cta-submit">
            Connect Your Farm →
          </button>
        </form>

        <div className="cta-note">
          Or reach us: <a href="mailto:hello@axotrix.io">hello@axotrix.io</a>
          <div style={{ fontWeight: 400, fontSize: '11px', color: 'rgba(255,255,255,0.25)', textAlign: 'center', marginTop: '12px' }}>
            🌾 Punjab · Sindh · KPK · Balochistan coverage
          </div>
        </div>
      </div>
    </section>
  );
}
