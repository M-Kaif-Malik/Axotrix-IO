'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useInView } from 'framer-motion';

export interface BootCardProps {
  title: string;
  badge: string;
  description: string;
  features: { text: string }[];
  metric: { value: string; label: string };
  accentColor: string;
  bootDelay: number;
  terminalLines?: string[];
}

export default function BootCard({
  title,
  badge,
  description,
  features,
  metric,
  accentColor,
  bootDelay,
  terminalLines,
}: BootCardProps) {
  const [status, setStatus] = useState<'idle' | 'booting' | 'loaded'>('idle');
  const [bootStep, setBootStep] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const isInView = useInView(containerRef, { once: true, amount: 0.1 });

  useEffect(() => {
    if (isInView && status === 'idle') {
      setTimeout(() => setStatus('booting'), bootDelay);
      setTimeout(() => setStatus('loaded'), bootDelay + 1800);
    }
  }, [isInView, bootDelay, status]);

  useEffect(() => {
    if (status === 'booting') {
      const t1 = setTimeout(() => setBootStep(1), 380);
      const t2 = setTimeout(() => setBootStep(2), 760);
      const t3 = setTimeout(() => setBootStep(3), 1140);
      const t4 = setTimeout(() => setBootStep(4), 1500);
      
      // We also trigger a layout reflow for the progress bar to start animating
      // The CSS transition handles the linear 1.8s width change
      
      return () => {
        clearTimeout(t1);
        clearTimeout(t2);
        clearTimeout(t3);
        clearTimeout(t4);
      };
    }
  }, [status]);

  // Hex opacity helpers for hover states
  const accent35 = accentColor + '59';
  const accent8 = accentColor + '14';

  return (
    <div
      ref={containerRef}
      className="boot-card"
      style={{
        '--accent': accentColor,
        '--accent-35': accent35,
        '--accent-8': accent8,
        opacity: status === 'idle' ? 0.01 : 1,
      } as React.CSSProperties}
    >
      <style>{`
        .boot-card {
          background: rgba(255,255,255,0.04);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 20px;
          padding: 36px;
          height: 100%;
          min-height: 420px;
          transition: border-color 0.3s, box-shadow 0.3s, opacity 0.3s ease-out;
          display: flex;
          flex-direction: column;
          font-family: var(--font-display), sans-serif;
        }
        
        .boot-card:hover {
          border-color: var(--accent-35);
          box-shadow: 0 0 40px var(--accent-8);
        }

        .badge-pill {
          display: inline-flex;
          align-items: center;
          padding: 4px 12px;
          border-radius: 9999px;
          border: 1px solid var(--accent-35);
          color: var(--accent);
          font-weight: 600;
          font-size: 10px;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          width: fit-content;
        }

        .card-title {
          font-weight: 700;
          font-size: 22px;
          color: white;
          margin-top: 16px;
          margin-bottom: 0;
        }

        .terminal-area {
          min-height: 120px;
          font-family: monospace;
          font-size: 12px;
          margin-top: 24px;
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .term-line {
          color: rgba(255,255,255,0.5);
          opacity: 0;
          animation: typeIn 0.1s forwards;
        }
        
        .term-line.ready {
          color: var(--accent);
          font-weight: 600;
        }

        @keyframes typeIn {
          to { opacity: 1; }
        }

        .progress-track {
          margin-top: 20px;
          width: 100%;
          height: 2px;
          background: rgba(255,255,255,0.08);
          border-radius: 1px;
          overflow: hidden;
        }

        .progress-fill {
          height: 100%;
          background: var(--accent);
          width: 0%;
        }
        
        /* When animating, transition width linearly over 1800ms */
        .progress-fill.animating {
          width: 100%;
          transition: width 1.8s linear;
        }

        .loaded-content {
          opacity: 0;
          animation: fadeIn 0.4s forwards;
          flex: 1;
          display: flex;
          flex-direction: column;
        }

        @keyframes fadeIn {
          to { opacity: 1; }
        }

        .card-desc {
          font-weight: 400;
          font-size: 14px;
          color: rgba(255,255,255,0.5);
          line-height: 1.72;
          margin-top: 12px;
        }

        .feature-list {
          margin-top: 24px;
          display: flex;
          flex-direction: column;
          gap: 10px;
          flex: 1;
        }

        .feature-item {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .feature-check {
          font-weight: 700;
          font-size: 14px;
          color: var(--accent);
        }

        .feature-text {
          font-weight: 400;
          font-size: 14px;
          color: rgba(255,255,255,0.7);
        }

        .metric-block {
          margin-top: 28px;
          padding-top: 24px;
          border-top: 1px solid rgba(255,255,255,0.07);
        }

        .metric-val {
          font-weight: 800;
          font-size: 34px;
          color: white;
          line-height: 1;
        }

        .metric-label {
          font-weight: 500;
          font-size: 10px;
          letter-spacing: 0.2em;
          color: rgba(255,255,255,0.35);
          text-transform: uppercase;
          margin-top: 4px;
        }

        @media (max-width: 600px) {
          .boot-card {
            padding: 24px;
            min-height: 380px;
          }
          .card-title {
            font-size: 20px;
          }
          .card-desc {
            font-size: 13px;
          }
          .feature-text {
            font-size: 13px;
          }
          .metric-val {
            font-size: 28px;
          }
        }
      `}</style>

      {status === 'booting' && (
        <>
          <div className="badge-pill">{badge}</div>
          <h3 className="card-title">{title}</h3>
          
          <div className="terminal-area">
            {bootStep >= 0 && <div className="term-line">{terminalLines ? terminalLines[0] : `> Scanning device registry......... OK`}</div>}
            {bootStep >= 1 && <div className="term-line">{terminalLines ? terminalLines[1] : `> Loading hardware abstraction layer OK`}</div>}
            {bootStep >= 2 && <div className="term-line">{terminalLines ? terminalLines[2] : `> Establishing MQTT broker......... OK`}</div>}
            {bootStep >= 3 && <div className="term-line">{terminalLines ? terminalLines[3] : `> Firmware checksum verified....... OK`}</div>}
            {bootStep >= 4 && <div className="term-line ready">{terminalLines ? terminalLines[4] : `> Device ready.`}</div>}
          </div>

          <div className="progress-track">
            {/* The progress bar mounts at 0% and immediately transitions to 100% when 'animating' class applies */}
            <div 
              className={`progress-fill ${status === 'booting' ? 'animating' : ''}`}
            />
          </div>
        </>
      )}

      {status === 'loaded' && (
        <div className="loaded-content">
          <div className="badge-pill">{badge}</div>
          <h3 className="card-title">{title}</h3>
          <div className="card-desc">{description}</div>
          
          <div className="feature-list">
            {features.map((f, i) => (
              <div key={i} className="feature-item">
                <span className="feature-check">✓</span>
                <span className="feature-text">{f.text}</span>
              </div>
            ))}
          </div>

          <div className="metric-block">
            <div className="metric-val">{metric.value}</div>
            <div className="metric-label">{metric.label}</div>
          </div>
        </div>
      )}
    </div>
  );
}
