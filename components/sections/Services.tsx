import BootCard from '@/components/ui/BootCard';

export default function Services() {
  return (
    <section id="solutions" style={{ padding: '80px 0', position: 'relative', zIndex: 10 }}>
      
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
          HARDWARE & EDGE SOLUTIONS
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
          {'Four Pillar Infrastructure.\nEndless Connected Capability.'}
        </h2>
        <p
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 400,
            fontSize: '16px',
            color: 'rgba(255,255,255,0.45)',
            marginTop: '14px',
            maxWidth: '620px',
            margin: '14px auto 0'
          }}
        >
          From industrial machinery and smart facilities to precision field sensing — we engineer reliable connected hardware for any enterprise environment.
        </p>
      </div>

      <div 
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '24px',
          maxWidth: '1200px',
          margin: '60px auto 0',
          padding: '0 32px',
        }}
      >
        <BootCard
          title="Industrial IoT & IIoT"
          badge="Smart Industry"
          description="Industrial machinery, motors, and processing equipment monitored 24/7. AI models analyze vibration and thermal data to predict failures 72 hours before they occur."
          features={[
            { text: "Vibration and thermal telemetry on critical equipment" },
            { text: "AI failure prediction 48-72 hours in advance" },
            { text: "Automated maintenance scheduling and alerts" }
          ]}
          metric={{ value: "73%", label: "REDUCTION IN UNPLANNED DOWNTIME" }}
          accentColor="#20c997"
          bootDelay={0}
          terminalLines={[
            "> Connecting to industrial sensor bus.... OK",
            "> Reading motor vibration & thermals.... OK",
            "> AI failure prediction model active... OK",
            "> 0 anomaly flags detected............. OK",
            "> Industrial IoT System online."
          ]}
        />

        <BootCard
          title="Smart Infrastructure"
          badge="Smart Facilities"
          description="Transform facilities with real-time environmental monitoring, smart HVAC control, and automated power optimization. Reduce energy consumption dynamically."
          features={[
            { text: "Building climate & air quality monitoring" },
            { text: "Automated HVAC and energy load balancing" },
            { text: "Occupancy-based power management" }
          ]}
          metric={{ value: "42%", label: "AVERAGE FACILITY ENERGY SAVINGS" }}
          accentColor="#228be6"
          bootDelay={100}
          terminalLines={[
            "> Scanning HVAC node network............ OK",
            "> Measuring ambient CO2 & temperature... OK",
            "> Computing energy load balance......... OK",
            "> HVAC automated schedule active........ OK",
            "> Smart Infrastructure online."
          ]}
        />

        <BootCard
          title="Precision Agriculture"
          badge="Smart Farming"
          description="AI-powered field sensors monitor soil moisture, pH, and weather conditions in real-time. Automated irrigation schedules deliver water only when and where needed."
          features={[
            { text: "Real-time soil moisture, pH, and nutrient telemetry" },
            { text: "Weather-aware automated irrigation control" },
            { text: "Crop disease detection via micro-imagery" }
          ]}
          metric={{ value: "94%", label: "FIELD TELEMETRY ACCURACY" }}
          accentColor="#40c057"
          bootDelay={200}
          terminalLines={[
            "> Connecting to soil sensor array...... OK",
            "> Reading soil pH & moisture levels..... OK",
            "> Fetching weather forecast feed........ OK",
            "> Valve schedule updated for Zone 4..... OK",
            "> Precision Agriculture online."
          ]}
        />

        <BootCard
          title="Asset Tracking & Logistics"
          badge="Edge Telemetry"
          description="GPS trackers, environmental sensors, and cellular/LoRaWAN gateways keep high-value assets and equipment accounted for across distributed operations."
          features={[
            { text: "Real-time GPS tracking & geo-fencing alerts" },
            { text: "Shock, tilt, and temperature loggers for cargo" },
            { text: "Low-power battery management (5+ year lifespan)" }
          ]}
          metric={{ value: "99.8%", label: "ASSET VISIBILITY COVERAGE" }}
          accentColor="#f59f00"
          bootDelay={300}
          terminalLines={[
            "> Scanning GPS & LoRaWAN gateways........ OK",
            "> Ping response: 47 active asset nodes.. OK",
            "> Geo-fence status: All clear.......... OK",
            "> Battery health average: 98%........... OK",
            "> Asset Tracking online."
          ]}
        />
      </div>

    </section>
  );
}
