'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const ALL_ALERTS = [
  "Zone C moisture below 50% — irrigation triggered",
  "All cattle within geo-fence ✓",
  "Weather alert: Rain forecast in 6h — pausing Zone B irrigation",
  "Crop health scan complete — Zone A: No disease detected",
  "Pump station #2: Operating normally",
  "Zone E soil pH: 6.4 — consider lime application",
  "Harvest AI: Zone A optimal window in 14 days",
  "Temperature spike detected — crop stress monitoring active"
];

function Sparkline() {
  const points = "0,15 20,12 40,16 60,8 80,10 100,2";
  return (
    <svg viewBox="0 0 100 20" style={{ width: '60px', height: '14px', overflow: 'visible', marginTop: '6px' }}>
      <polyline points={points} fill="none" stroke="#40c057" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function FarmDashboard() {
  const [mounted, setMounted] = useState(false);
  const [time, setTime] = useState('');
  
  const [irrigationActive, setIrrigationActive] = useState(3);
  
  const initialZones = [
    { id: 'A', name: 'ZONE A', crop: 'WHEAT', baseMoisture: 72, statusLabel: 'OPTIMAL', color: '#40c057' },
    { id: 'B', name: 'ZONE B', crop: 'RICE', baseMoisture: 88, statusLabel: 'HIGH — Rain expected', color: '#228be6' },
    { id: 'C', name: 'ZONE C', crop: 'VEGETABLES', baseMoisture: 45, statusLabel: 'IRRIGATING', color: '#228be6' },
    { id: 'D', name: 'ZONE D', crop: 'WHEAT', baseMoisture: 71, statusLabel: 'OPTIMAL', color: '#40c057' },
    { id: 'E', name: 'ZONE E', crop: 'MANGO ORCHARD', baseMoisture: 55, statusLabel: 'LOW MOISTURE', color: '#f59f00' },
    { id: 'F', name: 'ZONE F', crop: 'COTTON', baseMoisture: 68, statusLabel: 'OPTIMAL', color: '#40c057' }
  ];
  const [zones, setZones] = useState(initialZones);

  const initialDots = Array.from({ length: 8 }).map((_, i) => ({
    id: i,
    x: 20 + Math.random() * 60,
    y: 20 + Math.random() * 60,
  }));
  const [dots, setDots] = useState(initialDots);

  const [alerts, setAlerts] = useState([ALL_ALERTS[0], ALL_ALERTS[1], ALL_ALERTS[2], ALL_ALERTS[3]]);
  const [alertIndex, setAlertIndex] = useState(4);

  useEffect(() => {
    setMounted(true);
    
    const updateTime = () => {
      setTime(new Date().toLocaleTimeString('en-US', { hour12: false }) + ' PKT');
    };
    updateTime();
    const tInt = setInterval(updateTime, 1000);

    const iInt = setInterval(() => {
      setIrrigationActive(Math.floor(Math.random() * 3) + 2);
    }, 20000);

    const zInt = setInterval(() => {
      setZones(prev => prev.map(z => {
        let nextM = z.baseMoisture + (Math.random() * 4 - 2);
        if (nextM > 100) nextM = 100;
        if (nextM < 0) nextM = 0;
        
        let c = '#40c057';
        let s = 'OPTIMAL';
        if (nextM < 60) { c = '#f59f00'; s = 'LOW MOISTURE'; }
        if (nextM > 80) { c = '#228be6'; s = 'HIGH'; }
        
        // Overrides
        if (z.id === 'B') { c = '#228be6'; s = 'HIGH — Rain expected'; }
        if (z.id === 'C') { c = '#228be6'; s = 'IRRIGATING'; }
        if (z.id === 'E') { c = '#f59f00'; s = 'LOW MOISTURE'; }
        
        return { ...z, baseMoisture: parseFloat(nextM.toFixed(1)), color: c, statusLabel: s };
      }));
    }, 5000);

    const dInt = setInterval(() => {
      setDots(prev => prev.map(d => {
        let dx = (Math.random() - 0.5) * 8;
        let dy = (Math.random() - 0.5) * 8;
        let nx = d.x + dx;
        let ny = d.y + dy;
        if (nx < 15) nx = 20;
        if (nx > 85) nx = 80;
        if (ny < 15) ny = 20;
        if (ny > 85) ny = 80;
        return { ...d, x: nx, y: ny };
      }));
    }, 5000);

    const aInt = setInterval(() => {
      setAlerts(prev => {
        const nextFeed = [ALL_ALERTS[alertIndex], ...prev];
        if (nextFeed.length > 5) nextFeed.pop();
        return nextFeed;
      });
      setAlertIndex(prev => (prev + 1) % ALL_ALERTS.length);
    }, 8000);

    return () => {
      clearInterval(tInt);
      clearInterval(iInt);
      clearInterval(zInt);
      clearInterval(dInt);
      clearInterval(aInt);
    };
  }, [alertIndex]);

  if (!mounted) return null;

  return (
    <section id="smart-farm" style={{ padding: '60px 0', position: 'relative', zIndex: 10 }}>
      
      {/* SECTION HEADER */}
      <div style={{ textAlign: 'center', marginBottom: '60px', padding: '0 24px' }}>
        <div 
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 700,
            fontSize: '11px',
            letterSpacing: '0.3em',
            color: '#40c057',
            textTransform: 'uppercase',
            marginBottom: '16px'
          }}
        >
          FARM INTELLIGENCE HUB
        </div>
        <h2 
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 700,
            fontSize: 'clamp(28px, 3.5vw, 40px)',
            color: 'white',
            lineHeight: 1.1,
            whiteSpace: 'pre-line'
          }}
        >
          {'Your Entire Farm.\nOn One Screen.'}
        </h2>
        <p
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 400,
            fontSize: '16px',
            color: 'rgba(255,255,255,0.45)',
            marginTop: '14px',
            maxWidth: '560px',
            margin: '14px auto 0'
          }}
        >
          This is what your farm looks like through Axotrix Systems. Every zone. Every animal. Every drop of water.
        </p>
      </div>

      {/* DASHBOARD CONTAINER */}
      <div 
        style={{
          maxWidth: '1100px',
          margin: '0 auto',
          padding: '0 32px',
        }}
      >
        <div style={{
          background: 'rgba(2,10,5,0.75)',
          backdropFilter: 'blur(24px)',
          WebkitBackdropFilter: 'blur(24px)',
          border: '1px solid rgba(64,192,87,0.2)',
          borderRadius: '20px',
          overflow: 'hidden',
          boxShadow: '0 20px 60px rgba(0,0,0,0.4)'
        }}>
          
          {/* Header bar */}
          <div style={{
            height: '40px',
            background: 'rgba(64,192,87,0.07)',
            borderBottom: '1px solid rgba(64,192,87,0.12)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '0 16px'
          }}>
            <span style={{ fontFamily: 'monospace', fontSize: '10px', color: 'rgba(255,255,255,0.3)' }}>
              AXOTRIX FARM INTELLIGENCE v1.4 · SARGODHA AGRI CLUSTER
            </span>
            <span style={{ fontFamily: 'monospace', fontSize: '10px', color: 'rgba(255,255,255,0.2)', display: 'none', '@media(min-width: 640px)': { display: 'block' } } as any}>
              {time}
            </span>
            <span style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '9px', color: '#40c057', letterSpacing: '0.05em' }}>
              ● ALL ZONES MONITORED
            </span>
          </div>

          <div style={{ padding: '24px' }}>
            
            {/* ROW 1 — 3 METRIC CARDS */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px', marginBottom: '32px' }}>
              {/* CARD A — FIELDS ACTIVE */}
              <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '12px', padding: '16px' }}>
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '10px', letterSpacing: '0.1em', color: 'rgba(255,255,255,0.4)', marginBottom: '8px' }}>
                  FIELDS MONITORED
                </div>
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '36px', color: '#40c057', lineHeight: 1 }}>
                  6 / 8
                </div>
                <div style={{ marginTop: '10px', fontSize: '11px', color: 'rgba(255,255,255,0.4)' }}>
                  <span style={{ color: '#40c057' }}>●</span> 6 active &nbsp; <span style={{ color: 'rgba(255,255,255,0.2)' }}>○</span> 2 maintenance
                </div>
                <Sparkline />
              </div>

              {/* CARD B — IRRIGATION STATUS */}
              <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '12px', padding: '16px' }}>
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '10px', letterSpacing: '0.1em', color: 'rgba(255,255,255,0.4)', marginBottom: '8px' }}>
                  IRRIGATION
                </div>
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '28px', color: '#228be6', lineHeight: 1.1 }}>
                  {irrigationActive} ZONES ACTIVE
                </div>
                <div style={{ display: 'flex', gap: '6px', marginTop: '12px' }}>
                  {[...Array(irrigationActive)].map((_, i) => (
                    <motion.div
                      key={i}
                      animate={{ opacity: [1, 0.3, 1] }}
                      transition={{ repeat: Infinity, duration: 1.5, delay: i * 0.2 }}
                      style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#228be6', boxShadow: '0 0 8px rgba(34,139,230,0.5)' }}
                    />
                  ))}
                </div>
                <div style={{ marginTop: '10px', fontSize: '11px', color: 'rgba(255,255,255,0.4)' }}>
                  2.4k liters flowing right now
                </div>
              </div>

              {/* CARD C — LIVESTOCK STATUS */}
              <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '12px', padding: '16px' }}>
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '10px', letterSpacing: '0.1em', color: 'rgba(255,255,255,0.4)', marginBottom: '8px' }}>
                  HERD STATUS
                </div>
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '36px', color: '#f59f00', lineHeight: 1 }}>
                  47 / 47
                </div>
                <div style={{ marginTop: '10px', fontSize: '11px', color: 'rgba(255,255,255,0.4)' }}>
                  <span style={{ color: '#f59f00' }}>●</span> All cattle within boundaries
                </div>
                <div style={{ marginTop: '6px', fontSize: '11px', color: 'rgba(255,255,255,0.25)' }}>
                  Last GPS sync: 12s ago
                </div>
              </div>
            </div>

            {/* ROW 2 — FIELD ZONES GRID */}
            <div className="mb-8">
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '10px', letterSpacing: '0.1em', color: 'rgba(255,255,255,0.4)', marginBottom: '12px' }}>
                FIELD ZONES — REAL-TIME STATUS
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '12px' }}>
                {zones.map((zone) => (
                  <div key={zone.id} style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: '10px', padding: '14px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                      <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px' }}>
                        <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '12px', color: 'white' }}>{zone.name}</span>
                        <span style={{ fontFamily: 'var(--font-display)', fontWeight: 500, fontSize: '10px', color: 'rgba(255,255,255,0.4)' }}>{zone.crop}</span>
                      </div>
                      <span style={{
                        fontFamily: 'var(--font-display)',
                        fontWeight: 600,
                        fontSize: '9px',
                        padding: '3px 8px',
                        borderRadius: '12px',
                        background: `${zone.color}20`,
                        color: zone.color,
                        border: `1px solid ${zone.color}40`,
                        letterSpacing: '0.05em'
                      }}>
                        {zone.statusLabel}
                      </span>
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                      <span style={{ fontFamily: 'monospace', fontSize: '9px', color: 'rgba(255,255,255,0.3)' }}>MOISTURE</span>
                      <span style={{ fontFamily: 'monospace', fontSize: '11px', color: zone.color }}>{zone.baseMoisture}%</span>
                    </div>
                    
                    <div style={{ width: '100%', height: '6px', background: 'rgba(255,255,255,0.1)', borderRadius: '3px', overflow: 'hidden' }}>
                      <motion.div 
                        animate={{ width: `${zone.baseMoisture}%` }}
                        transition={{ duration: 1 }}
                        style={{ height: '100%', background: zone.color, borderRadius: '3px' }}
                      />
                    </div>
                    
                    <div style={{ textAlign: 'right', marginTop: '6px' }}>
                      <span style={{ fontFamily: 'monospace', fontSize: '9px', color: 'rgba(255,255,255,0.25)' }}>2s ago</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* ROW 3 — LIVESTOCK MAP + ALERT FEED */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '24px' }}>
              
              {/* LEFT — LIVESTOCK GPS */}
              <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '12px', padding: '16px', display: 'flex', flexDirection: 'column' }}>
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '10px', letterSpacing: '0.1em', color: 'rgba(255,255,255,0.4)', marginBottom: '16px' }}>
                  HERD LOCATION — PUNJAB RANCH
                </div>
                <div style={{ 
                  flex: 1, 
                  minHeight: '200px', 
                  background: 'rgba(0,0,0,0.3)', 
                  border: '1px solid rgba(255,255,255,0.05)', 
                  borderRadius: '8px', 
                  position: 'relative',
                  overflow: 'hidden'
                }}>
                  {/* Geo-fence box */}
                  <div style={{
                    position: 'absolute',
                    top: '10%', left: '10%', right: '10%', bottom: '10%',
                    border: '1px dashed rgba(245,159,0,0.3)',
                    borderRadius: '8px'
                  }} />
                  
                  {/* Cattle dots */}
                  {dots.map(dot => (
                    <motion.div
                      key={dot.id}
                      animate={{ left: `${dot.x}%`, top: `${dot.y}%` }}
                      transition={{ duration: 4, ease: "linear" }}
                      style={{
                        position: 'absolute',
                        width: '6px', height: '6px',
                        background: '#f59f00',
                        borderRadius: '50%',
                        boxShadow: '0 0 8px rgba(245,159,0,0.6)'
                      }}
                    />
                  ))}
                </div>
                <div style={{ marginTop: '12px', fontSize: '11px', color: 'rgba(255,255,255,0.4)', textAlign: 'center' }}>
                  47 cattle tracked · All within boundary
                </div>
              </div>

              {/* RIGHT — SMART ALERT FEED */}
              <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '12px', padding: '16px', display: 'flex', flexDirection: 'column' }}>
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '10px', letterSpacing: '0.1em', color: 'rgba(255,255,255,0.4)', marginBottom: '16px' }}>
                  FIELD INTELLIGENCE FEED
                </div>
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '10px', overflow: 'hidden' }}>
                  <AnimatePresence>
                    {alerts.map((alert, i) => {
                      const alertTime = new Date(Date.now() - i * 8000).toLocaleTimeString('en-US', { hour12: false });
                      return (
                        <motion.div
                          key={`${alert}-${i}`} // simple unique key for sliding
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0 }}
                          style={{ fontFamily: 'monospace', fontSize: '11px', color: 'rgba(255,255,255,0.55)', display: 'flex', gap: '10px' }}
                        >
                          <span style={{ color: '#40c057' }}>[{alertTime}]</span>
                          <span>{alert}</span>
                        </motion.div>
                      );
                    })}
                  </AnimatePresence>
                </div>
              </div>

            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
