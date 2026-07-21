import BootCard from '@/components/ui/BootCard';

export default function Services() {
  return (
    <section id="solutions" style={{ padding: '60px 0', position: 'relative', zIndex: 10 }}>
      
      {/* Header */}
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
          WHAT WE GROW
        </div>
        <h2 
          className="services-heading"
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 700,
            fontSize: 'clamp(32px, 3.5vw, 48px)',
            color: 'white',
            lineHeight: 1.1,
            whiteSpace: 'pre-line'
          }}
        >
          {'Four Solutions.\nOne Intelligent Farm.'}
        </h2>
        <p
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 400,
            fontSize: '16px',
            color: 'rgba(255,255,255,0.45)',
            marginTop: '14px',
            maxWidth: '600px',
            margin: '14px auto 0'
          }}
        >
          From the soil beneath your crops to the herd in your pasture — every layer of your operation, monitored and optimized.
        </p>
      </div>

      <div 
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '24px',
          maxWidth: '900px',
          margin: '60px auto 0',
          padding: '0 32px',
        }}
      >
        <BootCard
          title="Crop Intelligence"
          badge="Smart Farming"
          description="AI-powered sensors monitor soil conditions, detect diseases before they spread, and predict optimal harvest windows. Your crops speak — we translate."
          features={[
            { text: "Real-time soil moisture, pH, and nutrient monitoring" },
            { text: "AI disease detection via image analysis" },
            { text: "Yield prediction and harvest window forecasting" }
          ]}
          metric={{ value: "94%", label: "DISEASE DETECTION ACCURACY" }}
          accentColor="#40c057"
          bootDelay={0}
          terminalLines={[
            "> Connecting to soil sensor array...... OK",
            "> Loading crop health AI model......... OK",
            "> Running disease scan — 0 threats...... OK",
            "> Soil pH: 6.8 — optimal for wheat..... OK",
            "> Crop Intelligence online."
          ]}
        />

        <BootCard
          title="Precision Irrigation"
          badge="Intelligent Irrigation"
          description="Stop guessing when to water. AI analyzes soil moisture, weather forecasts, and crop water requirements to deliver exactly the right amount of water at exactly the right time."
          features={[
            { text: "Automated zone-based irrigation control" },
            { text: "Weather-aware scheduling (rain detection, temperature)" },
            { text: "Water usage reporting and waste reduction analytics" }
          ]}
          metric={{ value: "35%", label: "AVERAGE WATER SAVINGS" }}
          accentColor="#228be6"
          bootDelay={100}
          terminalLines={[
            "> Scanning moisture levels by zone...... OK",
            "> Fetching weather forecast data........ OK",
            "> Computing optimal irrigation schedule. OK",
            "> Connecting to valve control system.... OK",
            "> Precision Irrigation online."
          ]}
        />

        <BootCard
          title="Livestock Intelligence"
          badge="Smart Livestock"
          description="GPS collars, health sensors, and behavioral AI keep your herd safe, healthy, and accounted for. Know where every animal is. Know how every animal feels."
          features={[
            { text: "Real-time GPS herd tracking and geo-fencing" },
            { text: "Health monitoring — temperature, activity, feeding patterns" },
            { text: "Early illness detection before symptoms appear" }
          ]}
          metric={{ value: "60%", label: "REDUCTION IN LIVESTOCK LOSSES" }}
          accentColor="#f59f00"
          bootDelay={200}
          terminalLines={[
            "> Scanning GPS collar network........... OK",
            "> Loading herd health baseline data..... OK",
            "> Checking geo-fence boundaries......... OK",
            "> All 47 cattle within safe zones....... OK",
            "> Livestock Intelligence online."
          ]}
        />

        <BootCard
          title="Predictive Maintenance"
          badge="Smart Industry"
          description="Industrial machinery, irrigation pumps, and processing equipment monitored 24/7. AI predicts failures days before they happen, eliminating unplanned downtime during critical harvest periods."
          features={[
            { text: "Vibration and temperature monitoring on critical equipment" },
            { text: "AI failure prediction 48-72 hours in advance" },
            { text: "Automated maintenance scheduling and alerts" }
          ]}
          metric={{ value: "73%", label: "REDUCTION IN UNPLANNED DOWNTIME" }}
          accentColor="#20c997"
          bootDelay={300}
          terminalLines={[
            "> Vibration and temperature monitoring on critical equipment... OK", // Keeping this as a placeholder or using shorter if needed, wait the prompt said:
            "> AI failure prediction 48-72 hours in advance... OK", // actually prompt didn't provide specific terminal lines for #4
            "> Automated maintenance scheduling and alerts... OK", // Wait, user prompt DID provide terminal lines. Oh wait, it didn't!
            "> System diagnostics complete........ OK",
            "> Predictive Maintenance online."
          ]}
        />
      </div>

    </section>
  );
}
