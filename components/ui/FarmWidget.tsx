'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

function Sparkline({ data, color }: { data: number[], color: string }) {
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min === 0 ? 1 : max - min;
  
  const points = data.map((val, i) => {
    const x = (i / (data.length - 1)) * 100;
    const y = 100 - ((val - min) / range) * 100;
    return `${x},${y}`;
  }).join(' ');

  return (
    <svg viewBox="0 -10 100 120" preserveAspectRatio="none" style={{ width: '100%', height: '24px', overflow: 'visible' }}>
      <polyline
        points={points}
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function FarmWidget() {
  const [mounted, setMounted] = useState(false);

  // --- States ---
  const [moistureData, setMoistureData] = useState<number[]>(Array(10).fill(72));
  const [tempData, setTempData] = useState<number[]>(Array(10).fill(32.4));
  const [healthVal, setHealthVal] = useState(94);
  const [flowData, setFlowData] = useState<number[]>(Array(10).fill(2.4));
  const [alertIndex, setAlertIndex] = useState(0);
  const [time, setTime] = useState('');

  const ALERTS = [
    { char: "✓", text: " Zone A moisture optimal — irrigation paused", color: "#40c057" },
    { char: "⚠", text: " Temperature rising — checking crop stress index", color: "#f59f00" },
    { char: "✓", text: " Pest risk: LOW · No treatment required", color: "#40c057" },
    { char: "●", text: " AI prediction: Harvest window in 18 days", color: "#4c6ef5" },
    { char: "✓", text: " Soil pH 6.8 — ideal for wheat growth", color: "#40c057" },
  ];

  useEffect(() => {
    setMounted(true);

    const mInt = setInterval(() => {
      setMoistureData(prev => [...prev.slice(1), 72 + (Math.random() * 8 - 4)]);
    }, 3000);

    const tInt = setInterval(() => {
      setTempData(prev => [...prev.slice(1), 32.4 + (Math.random() * 1.6 - 0.8)]);
    }, 5000);

    const hInt = setInterval(() => {
      setHealthVal(94 + Math.floor(Math.random() * 5 - 2));
    }, 8000);

    const fInt = setInterval(() => {
      setFlowData(prev => [...prev.slice(1), Math.max(0, 2.4 + (Math.random() * 1.2 - 0.6))]);
    }, 2000);

    const aInt = setInterval(() => {
      setAlertIndex(prev => (prev + 1) % ALERTS.length);
    }, 10000);

    const timeInt = setInterval(() => {
      setTime(new Date().toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' }) + ' PKT');
    }, 1000);
    
    // Initial time set
    setTime(new Date().toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' }) + ' PKT');

    return () => {
      clearInterval(mInt);
      clearInterval(tInt);
      clearInterval(hInt);
      clearInterval(fInt);
      clearInterval(aInt);
      clearInterval(timeInt);
    };
  }, []);

  if (!mounted) return null;

  const moistureVal = moistureData[moistureData.length - 1];
  const tempVal = tempData[tempData.length - 1];
  const flowVal = flowData[flowData.length - 1];
  const currentAlert = ALERTS[alertIndex];

  const moistureIsOptimal = moistureVal >= 60 && moistureVal <= 80;
  const moistureStatusColor = moistureIsOptimal ? '#40c057' : '#f59f00';
  const moistureStatusText = moistureIsOptimal ? "Optimal for wheat" : "Low — irrigating";

  const flowIsActive = flowVal > 0.5;

  return (
    <div style={{
      width: '100%',
      maxWidth: '480px',
      background: 'rgba(2,10,5,0.9)',
      backdropFilter: 'blur(24px)',
      WebkitBackdropFilter: 'blur(24px)',
      border: '1px solid rgba(64,192,87,0.3)',
      borderRadius: '16px',
      boxShadow: '0 0 60px rgba(32,201,151,0.1), inset 0 1px 0 rgba(255,255,255,0.04)',
      overflow: 'hidden',
      color: 'white',
      fontFamily: 'var(--font-display), sans-serif'
    }}>
      
      {/* HEADER BAR */}
      <div style={{
        height: '38px',
        background: 'rgba(64,192,87,0.08)',
        borderBottom: '1px solid rgba(64,192,87,0.14)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 14px'
      }}>
        <div style={{ display: 'flex', gap: '6px' }}>
          <div style={{ width: 10, height: 10, borderRadius: '50%', background: 'rgba(255,95,86,1)' }} />
          <div style={{ width: 10, height: 10, borderRadius: '50%', background: 'rgba(255,189,46,1)' }} />
          <div style={{ width: 10, height: 10, borderRadius: '50%', background: 'rgba(39,201,63,1)' }} />
        </div>
        <div style={{
          fontSize: '8px',
          fontWeight: 500,
          letterSpacing: '0.2em',
          color: 'rgba(255,255,255,0.28)',
          textTransform: 'uppercase',
          whiteSpace: 'nowrap',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          padding: '0 8px'
        }}>
          AXOTRIX FIELD INTEL · ZONE A — PUNJAB
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <motion.div
            animate={{ opacity: [1, 0.4, 1] }}
            transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
            style={{ width: 6, height: 6, borderRadius: '50%', backgroundColor: '#40c057', boxShadow: '0 0 8px #40c057' }}
          />
          <span style={{ color: '#40c057', fontSize: '10px', fontWeight: 600, letterSpacing: '0.05em' }}>MONITORING</span>
        </div>
      </div>

      {/* FIELD INFO BAR */}
      <div style={{
        padding: '10px 16px',
        borderBottom: '1px solid rgba(255,255,255,0.05)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <span style={{ fontFamily: 'monospace', fontSize: '10px', color: 'rgba(255,255,255,0.3)' }}>
          FIELD_ID: AX-FARM-0047
        </span>
        <span style={{ fontFamily: 'monospace', fontSize: '10px', color: 'rgba(255,255,255,0.2)' }}>
          Sargodha District, Punjab
        </span>
        <span style={{
          fontSize: '9px',
          fontWeight: 600,
          color: '#40c057',
          border: '1px solid rgba(64,192,87,0.3)',
          padding: '2px 8px',
          borderRadius: '10px',
          letterSpacing: '0.05em'
        }}>
          WHEAT · SEASON: RABI
        </span>
      </div>

      {/* SENSOR READINGS GRID */}
      <div style={{
        padding: '18px 16px',
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '12px'
      }}>
        
        {/* CARD 1: SOIL MOISTURE */}
        <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '10px', padding: '12px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <div style={{ fontSize: '10px', fontWeight: 600, color: 'rgba(255,255,255,0.5)', letterSpacing: '0.05em' }}>
            SOIL MOISTURE <span style={{ fontSize: '14px', marginLeft: '4px' }}>💧</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '4px' }}>
            <span style={{ fontSize: '28px', fontWeight: 300, color: 'white' }}>{moistureVal.toFixed(1)}</span>
            <span style={{ fontSize: '14px', color: 'rgba(255,255,255,0.3)' }}>%</span>
          </div>
          <Sparkline data={moistureData} color="#228be6" />
          <div style={{ fontSize: '10px', color: moistureStatusColor, fontWeight: 500, marginTop: '2px' }}>
            ● {moistureStatusText}
          </div>
        </div>

        {/* CARD 2: AIR TEMP */}
        <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '10px', padding: '12px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <div style={{ fontSize: '10px', fontWeight: 600, color: 'rgba(255,255,255,0.5)', letterSpacing: '0.05em' }}>
            AIR TEMP
          </div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '4px' }}>
            <span style={{ fontSize: '28px', fontWeight: 300, color: 'white' }}>{tempVal.toFixed(1)}</span>
            <span style={{ fontSize: '14px', color: 'rgba(255,255,255,0.3)' }}>°C</span>
          </div>
          <Sparkline data={tempData} color="#f59f00" />
          <div style={{ fontSize: '10px', color: 'rgba(255,255,255,0.4)', fontWeight: 500, marginTop: '2px' }}>
            <span style={{ color: '#40c057' }}>●</span> Suitable for growth
          </div>
        </div>

        {/* CARD 3: CROP HEALTH */}
        <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '10px', padding: '12px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <div style={{ fontSize: '10px', fontWeight: 600, color: 'rgba(255,255,255,0.5)', letterSpacing: '0.05em' }}>
            CROP HEALTH
          </div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '4px' }}>
            <span style={{ fontSize: '28px', fontWeight: 300, color: 'white' }}>{healthVal}</span>
            <span style={{ fontSize: '14px', color: 'rgba(255,255,255,0.3)' }}>/100</span>
          </div>
          <div style={{ width: '100%', height: '8px', background: 'rgba(255,255,255,0.05)', borderRadius: '4px', overflow: 'hidden', margin: '8px 0' }}>
            <motion.div
              animate={{ width: `${healthVal}%` }}
              transition={{ type: 'spring', bounce: 0, duration: 1 }}
              style={{
                height: '100%',
                background: 'linear-gradient(90deg, #40c057 0%, #20c997 100%)',
                borderRadius: '4px'
              }}
            />
          </div>
          <div style={{ fontSize: '10px', color: 'rgba(255,255,255,0.4)', fontWeight: 500, marginTop: '2px' }}>
            <span style={{ color: '#40c057' }}>●</span> Excellent · No disease detected
          </div>
        </div>

        {/* CARD 4: WATER FLOW */}
        <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '10px', padding: '12px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <div style={{ fontSize: '10px', fontWeight: 600, color: 'rgba(255,255,255,0.5)', letterSpacing: '0.05em' }}>
            WATER FLOW
          </div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '4px' }}>
            <span style={{ fontSize: '28px', fontWeight: 300, color: 'white' }}>{flowVal.toFixed(1)}</span>
            <span style={{ fontSize: '14px', color: 'rgba(255,255,255,0.3)' }}>L/min</span>
          </div>
          <Sparkline data={flowData} color="#228be6" />
          <div style={{ fontSize: '10px', color: flowIsActive ? '#228be6' : 'rgba(255,255,255,0.4)', fontWeight: 600, marginTop: '2px' }}>
            {flowIsActive ? '● IRRIGATING' : 'STANDBY'}
          </div>
        </div>

      </div>

      {/* ALERT STRIP */}
      <div style={{
        padding: '8px 16px',
        background: 'rgba(64,192,87,0.06)',
        borderTop: '1px solid rgba(255,255,255,0.05)',
        borderBottom: '1px solid rgba(255,255,255,0.05)',
      }}>
        <AnimatePresence mode="wait">
          <motion.div
            key={alertIndex}
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            transition={{ duration: 0.3 }}
            style={{
              fontSize: '11px',
              fontWeight: 400,
              color: 'rgba(255,255,255,0.6)'
            }}
          >
            <span style={{ color: currentAlert.color, fontWeight: 600, marginRight: '4px' }}>
              {currentAlert.char}
            </span>
            {currentAlert.text}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* BOTTOM BAR */}
      <div style={{
        padding: '10px 16px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <span style={{ fontFamily: 'monospace', fontSize: '10px', color: 'rgba(255,255,255,0.3)' }}>
          SENSORS ACTIVE: 12/12
        </span>
        <span style={{ fontFamily: 'monospace', fontSize: '10px', color: 'rgba(255,255,255,0.25)' }}>
          {time}
        </span>
      </div>

    </div>
  );
}
