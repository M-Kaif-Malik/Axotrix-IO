'use client';

import React from 'react';

const REPORTS = [
  {
    accentColor: '#40c057', // green
    file: 'HARVEST_INTEL_01.log  ·  WHEAT · SARGODHA  ·  axotrix-agri-v2',
    badge: '● SEASON ACTIVE',
    industry: 'PRECISION AGRICULTURE',
    title: 'AI-Guided Wheat Farming — Sargodha District',
    challenge: 'A 200-acre wheat farm in Sargodha was over-irrigating by an estimated 40%, wasting water during Pakistan\'s dry season. Crop disease outbreaks caught late cost PKR 200,000+ in annual losses.',
    solution: 'Deployed 34 soil moisture sensors and an AI disease detection system using smartphone-captured leaf images. Irrigation now triggers automatically based on real soil data, not guesswork.',
    results: [
      { value: '38% Less Water', label: 'IRRIGATION CONSUMPTION' },
      { value: '3× Faster', label: 'DISEASE DETECTION VS MANUAL' },
      { value: 'PKR 340K', label: 'SAVED IN FIRST SEASON' }
    ]
  },
  {
    accentColor: '#228be6', // blue
    file: 'HARVEST_INTEL_02.log  ·  MANGO · MULTAN  ·  axotrix-agri-v2',
    badge: '✓ HARVEST COMPLETE',
    industry: 'ORCHARD MANAGEMENT',
    title: 'Precision Irrigation for Mango Orchards — Multan',
    challenge: 'A 150-acre mango orchard near Multan had inconsistent fruit quality due to uneven irrigation. Some trees were overwatered, others under-watered, resulting in 25% of the harvest being export-rejected.',
    solution: 'Zone-based drip irrigation controlled by soil moisture sensors in each orchard section. Each tree cluster gets exactly the water it needs, when it needs it. AI monitors sugar content development as harvest approaches.',
    results: [
      { value: '22% Higher', label: 'EXPORT-QUALITY FRUIT YIELD' },
      { value: '41% Less Water', label: 'DRIP IRRIGATION SAVINGS' },
      { value: 'PKR 1.2M', label: 'ADDITIONAL EXPORT REVENUE' }
    ]
  },
  {
    accentColor: '#f59f00', // amber
    file: 'HARVEST_INTEL_03.log  ·  CATTLE · BAHAWALPUR  ·  axotrix-agri-v2',
    badge: '● MONITORING',
    industry: 'LIVESTOCK INTELLIGENCE',
    title: 'Smart Herd Management — Bahawalpur Cattle Ranch',
    challenge: 'A 300-head cattle ranch was losing 8-12 animals annually to undetected illness and predator events. Manual daily headcounts were unreliable, and veterinary intervention always came too late.',
    solution: 'GPS collars on all cattle with geo-fence alerts for boundary breaches. Temperature and activity sensors detect early illness signs 18-24 hours before visible symptoms. Automated headcount every 15 minutes.',
    results: [
      { value: '91% Reduction', label: 'ANNUAL LIVESTOCK LOSSES' },
      { value: '24 Hours Earlier', label: 'ILLNESS DETECTION VS MANUAL' },
      { value: 'PKR 2.8M', label: 'ANNUAL VALUE PROTECTED' }
    ]
  }
];

export default function HarvestReports() {
  return (
    <section id="field-reports" style={{ padding: '60px 0', position: 'relative', zIndex: 10 }}>
      
      {/* HEADER */}
      <div style={{ textAlign: 'center', marginBottom: '80px', padding: '0 24px' }}>
        <div style={{
          fontFamily: 'var(--font-display)',
          fontWeight: 700,
          fontSize: '11px',
          letterSpacing: '0.3em',
          color: '#40c057',
          textTransform: 'uppercase',
          marginBottom: '8px'
        }}>
          HARVEST INTELLIGENCE REPORTS
        </div>
        <div style={{
          fontFamily: 'var(--font-display)',
          fontWeight: 400,
          fontSize: '10px',
          color: 'rgba(255,255,255,0.25)',
          letterSpacing: '0.15em',
          textTransform: 'uppercase',
          marginBottom: '24px'
        }}>
          AGRICULTURAL INTELLIGENCE — FIELD-VERIFIED DEPLOYMENT RECORDS
        </div>
        
        <h2 style={{
          fontFamily: 'var(--font-display)',
          fontWeight: 700,
          fontSize: 'clamp(28px, 3vw, 36px)',
          color: 'white',
          lineHeight: 1.1,
          whiteSpace: 'pre-line'
        }}>
          {'Real Farms.\nReal Results.\nReal Pakistan.'}
        </h2>
        <p style={{
          fontFamily: 'var(--font-display)',
          fontWeight: 400,
          fontSize: '16px',
          color: 'rgba(255,255,255,0.45)',
          marginTop: '16px',
        }}>
          Three agricultural deployments. Every metric from production fields.
        </p>
      </div>

      {/* CARDS LIST */}
      <div style={{
        maxWidth: '900px',
        margin: '0 auto',
        padding: '0 24px',
        display: 'flex',
        flexDirection: 'column',
        gap: '24px'
      }}>
        {REPORTS.map((report, idx) => (
          <div 
            key={idx}
            className="field-report-card"
            style={{
              background: 'rgba(2,10,5,0.7)',
              backdropFilter: 'blur(20px)',
              WebkitBackdropFilter: 'blur(20px)',
              border: '1px solid rgba(255,255,255,0.05)',
              borderRadius: '16px',
              overflow: 'hidden',
            }}
          >
            {/* HEADER BAR */}
            <div style={{
              background: 'rgba(255,255,255,0.02)',
              borderBottom: '1px solid rgba(255,255,255,0.05)',
              padding: '12px 20px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '12px'
            }}>
              <span style={{ fontFamily: 'monospace', fontSize: '11px', color: 'rgba(255,255,255,0.4)' }}>
                {report.file}
              </span>
              <span style={{ fontFamily: 'monospace', fontSize: '10px', color: report.accentColor, fontWeight: 600, letterSpacing: '0.05em' }}>
                {report.badge}
              </span>
            </div>

            {/* BODY */}
            <div style={{ padding: '32px 32px 40px' }}>
              <div style={{
                fontFamily: 'var(--font-display)',
                fontSize: '10px',
                letterSpacing: '0.15em',
                color: report.accentColor,
                fontWeight: 700,
                marginBottom: '12px',
                textTransform: 'uppercase'
              }}>
                {report.industry}
              </div>
              <h3 style={{
                fontFamily: 'var(--font-display)',
                fontSize: '28px',
                fontWeight: 700,
                color: 'white',
                marginBottom: '28px',
                lineHeight: 1.2
              }}>
                {report.title}
              </h3>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '24px', marginBottom: '36px' }}>
                <div>
                  <div style={{ fontFamily: 'monospace', fontSize: '11px', color: 'rgba(255,255,255,0.3)', marginBottom: '8px' }}>
                    // THE CHALLENGE
                  </div>
                  <p style={{ fontFamily: 'var(--font-display)', fontSize: '15px', lineHeight: 1.7, color: 'rgba(255,255,255,0.6)' }}>
                    {report.challenge}
                  </p>
                </div>
                <div>
                  <div style={{ fontFamily: 'monospace', fontSize: '11px', color: 'rgba(255,255,255,0.3)', marginBottom: '8px' }}>
                    // THE SOLUTION
                  </div>
                  <p style={{ fontFamily: 'var(--font-display)', fontSize: '15px', lineHeight: 1.7, color: 'rgba(255,255,255,0.6)' }}>
                    {report.solution}
                  </p>
                </div>
              </div>

              {/* RESULTS GRID */}
              <div style={{
                borderTop: '1px dashed rgba(255,255,255,0.1)',
                paddingTop: '28px',
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                gap: '24px'
              }}>
                {report.results.map((res, i) => (
                  <div key={i}>
                    <div style={{ fontFamily: 'var(--font-display)', fontSize: '24px', fontWeight: 800, color: 'white', marginBottom: '4px' }}>
                      {res.value}
                    </div>
                    <div style={{ fontFamily: 'var(--font-display)', fontSize: '10px', fontWeight: 600, letterSpacing: '0.1em', color: report.accentColor, textTransform: 'uppercase' }}>
                      {res.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
