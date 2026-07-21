import React from 'react';

export default function StatsBar() {
  const stats = [
    { number: '35%', label: 'AVERAGE WATER SAVINGS', prominent: true },
    { number: '3× Faster', label: 'DISEASE DETECTION', accent: true },
    { number: '40+', label: 'FARMS CONNECTED' },
    { number: '< 5 Min', label: 'ALERT RESPONSE TIME', accent: true },
  ];

  return (
    <div
      style={{
        width: '100%',
        background: 'var(--bg-elevated)',
        backdropFilter: 'blur(10px)',
        WebkitBackdropFilter: 'blur(10px)',
        borderTop: '1px solid var(--border)',
        borderBottom: '1px solid var(--border)',
        padding: '32px 0',
        position: 'relative',
        zIndex: 10,
      }}
    >
      <div
        style={{
          maxWidth: '1000px',
          margin: '0 auto',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '0 24px',
          flexWrap: 'wrap',
          gap: '24px',
        }}
      >
        {stats.map((stat, i) => (
          <React.Fragment key={stat.label}>
            <div style={{ textAlign: 'center', flex: 1, minWidth: '150px' }}>
              <div
                className="stat-value"
                style={{
                  fontFamily: 'var(--font-display), sans-serif',
                  fontWeight: 800,
                  fontSize: stat.prominent ? '48px' : '32px',
                  color: stat.accent ? '#40c057' : 'white',
                  textShadow: stat.prominent ? '0 0 40px rgba(255,255,255,0.3)' : 'none',
                  lineHeight: 1.1,
                }}
              >
                {stat.number}
              </div>
              <div
                style={{
                  fontFamily: 'var(--font-display), sans-serif',
                  fontWeight: stat.prominent ? 600 : 400,
                  fontSize: stat.prominent ? '14px' : '12px',
                  letterSpacing: '0.2em',
                  color: stat.prominent ? 'rgba(255,255,255,0.9)' : 'var(--text-muted)',
                  textTransform: 'uppercase',
                  marginTop: '8px',
                }}
              >
                {stat.label}
              </div>
            </div>
            {i < stats.length - 1 && (
              <div
                className="hidden md:block" // Tailwind class to hide divider on mobile wraps
                style={{
                  width: '1px',
                  height: '40px',
                  background: 'var(--border-strong)',
                }}
              />
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}
