'use client';
import React from 'react';

const STACK_ITEMS = [
  { name: "LoRa / LoRaWAN Sensors", role: "Long-range, low-power field sensors", color: "#40c057" },
  { name: "Soil Probe Networks", role: "pH, moisture, temperature, NPK sensing", color: "#40c057" },
  { name: "GPS Livestock Collars", role: "Real-time herd tracking hardware", color: "#40c057" },
  { name: "Drone Integration", role: "Aerial crop health imaging", color: "#40c057" },
  { name: "MQTT / LoRaWAN", role: "Agricultural IoT messaging protocols", color: "#20c997" },
  { name: "AgriML Models", role: "Crop disease and yield prediction AI", color: "#20c997" },
  { name: "Grafana / Custom Dashboards", role: "Farm intelligence visualization", color: "#20c997" },
  { name: "Python / TensorFlow", role: "Field data processing and AI inference", color: "#20c997" }
];

export default function TechStack() {
  return (
    <section style={{ padding: '60px 0', borderTop: '1px solid rgba(255,255,255,0.07)', fontFamily: 'var(--font-display), sans-serif' }}>
      <style dangerouslySetInnerHTML={{__html: `
        .stack-container {
          max-width: 1100px;
          margin: 0 auto;
          padding: 0 32px;
          display: flex;
          gap: 40px;
        }

        .stack-left {
          flex: 0 0 55%;
          padding-right: 60px;
        }

        .stack-right {
          flex: 0 0 45%;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .eyebrow {
          font-weight: 700;
          font-size: 11px;
          letter-spacing: 0.3em;
          text-transform: uppercase;
          color: #20c997;
          margin-bottom: 12px;
        }

        .stack-h2 {
          font-weight: 700;
          font-size: clamp(28px, 3vw, 34px);
          color: white;
          line-height: 1.2;
          margin: 0;
          white-space: pre-wrap;
        }

        .stack-sub {
          font-weight: 400;
          font-size: 15px;
          color: rgba(255,255,255,0.45);
          line-height: 1.7;
          margin-top: 16px;
        }

        .stack-list {
          margin-top: 36px;
          display: flex;
          flex-direction: column;
        }

        .stack-item {
          display: flex;
          align-items: center;
          gap: 14px;
          padding: 14px 0;
          border-bottom: 1px solid rgba(255,255,255,0.06);
        }

        .stack-item:last-child {
          border-bottom: none;
        }

        .stack-item-circle {
          width: 8px;
          height: 8px;
          border-radius: 50%;
        }

        .stack-item-name {
          font-weight: 600;
          font-size: 14px;
          color: white;
        }

        .stack-item-role {
          font-weight: 400;
          font-size: 12px;
          color: rgba(255,255,255,0.38);
          margin-top: 2px;
        }

        /* Diagram styles */
        .diagram-container {
          display: flex;
          flex-direction: column;
          align-items: center;
          width: 100%;
          padding: 40px;
          background: rgba(255,255,255,0.02);
          border: 1px solid rgba(255,255,255,0.05);
          border-radius: 20px;
        }

        .diag-box {
          background: rgba(2, 10, 5, 0.6);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          padding: 14px 10px;
          border-radius: 8px;
          font-family: monospace;
          font-size: 11px;
          color: rgba(255,255,255,0.5);
          text-align: center;
          width: 220px;
          white-space: nowrap;
        }

        .border-green { 
          border: 1px solid rgba(64,192,87,0.4);
          background: rgba(64,192,87,0.06);
          color: rgba(255,255,255,0.7);
        }
        .border-teal { 
          border: 1px solid rgba(32,201,151,0.5);
          background: rgba(32,201,151,0.08);
          color: rgba(255,255,255,0.7);
        }

        .diag-row {
          display: flex;
          justify-content: center;
          width: 100%;
          gap: 32px;
        }

        .diag-arrow {
          color: rgba(255,255,255,0.25);
          margin: 10px 0;
          display: flex;
          justify-content: center;
        }

        @media (max-width: 992px) {
          .stack-container {
            flex-direction: column;
          }
          .stack-left {
            flex: auto;
            padding-right: 0;
          }
          .stack-right {
            flex: auto;
            margin-top: 40px;
          }
        }
      `}} />

      <div className="stack-container">
        {/* LEFT COLUMN */}
        <div className="stack-left">
          <div className="eyebrow">THE AGRI-TECH STACK</div>
          <h2 className="stack-h2">{"The Stack Behind\nEvery Smart Farm."}</h2>
          <p className="stack-sub">
            Industrial-grade sensors. Agricultural AI. Your data, your farm.
          </p>
          
          <div className="stack-list">
            {STACK_ITEMS.map((item, idx) => (
              <div key={idx} className="stack-item">
                <div className="stack-item-circle" style={{ background: item.color, boxShadow: `0 0 8px ${item.color}80` }} />
                <div>
                  <div className="stack-item-name">{item.name}</div>
                  <div className="stack-item-role">{item.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT COLUMN */}
        <div className="stack-right">
          <div className="diagram-container">
            {/* Box 1 */}
            <div className="diag-box border-green">
              [ Field Sensors & GPS Collars ]
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', margin: '8px 0' }}>
              <div style={{ width: '1px', height: '24px', background: 'rgba(255,255,255,0.15)', marginBottom: '8px' }} />
              <div style={{ color: 'rgba(255,255,255,0.25)', fontSize: '16px', lineHeight: 1 }}>↓</div>
            </div>

            {/* Box 2 */}
            <div className="diag-box border-green">
              [ LoRa Gateway (Field-mounted) ]
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', margin: '8px 0' }}>
              <div style={{ width: '1px', height: '24px', background: 'rgba(255,255,255,0.15)', marginBottom: '8px' }} />
              <div style={{ color: 'rgba(255,255,255,0.25)', fontSize: '16px', lineHeight: 1 }}>↓</div>
            </div>

            {/* Box 3 */}
            <div className="diag-box border-teal">
              [ Cloud Data Pipeline ]
            </div>

            {/* Inclined Split Arrows */}
            <div style={{ display: 'flex', justifyContent: 'center', width: '100%', margin: '4px 0' }}>
              <svg width="212" height="32" viewBox="0 0 212 32" fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="1">
                <path d="M106 0 L106 8 L0 24 L0 32" />
                <path d="M106 8 L212 24 L212 32" />
              </svg>
            </div>

            {/* Row of two boxes */}
            <div className="diag-row" style={{ marginTop: '0px' }}>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <div style={{ color: 'rgba(255,255,255,0.25)', fontSize: '16px', lineHeight: 1, marginBottom: '8px' }}>↓</div>
                <div className="diag-box border-teal" style={{ width: '180px' }}>
                  [ AgriML Engine ]
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <div style={{ color: 'rgba(255,255,255,0.25)', fontSize: '16px', lineHeight: 1, marginBottom: '8px' }}>↓</div>
                <div className="diag-box border-teal" style={{ width: '180px' }}>
                  [ Time-Series DB ]
                </div>
              </div>
            </div>

            {/* Merging Bottom Arrows */}
            <div style={{ display: 'flex', justifyContent: 'center', width: '100%', margin: '4px 0' }}>
              <svg width="212" height="32" viewBox="0 0 212 32" fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="1">
                <path d="M0 0 L0 8 L106 24 L106 32" />
                <path d="M212 0 L212 8 L106 24 L106 32" />
              </svg>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <div style={{ color: 'rgba(255,255,255,0.25)', fontSize: '16px', lineHeight: 1, marginBottom: '8px' }}>↓</div>
              <div className="diag-box border-teal">
                [ Farm Intelligence Dashboard ]
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
