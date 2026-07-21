'use client';

import { useEffect, useRef } from 'react';

const ZONES = [
  { id: 'A', name: 'WHEAT', x: 0.05, y: 0.08, w: 0.28, h: 0.25, color: '180,150,30', baseAlpha: 0.18 },
  { id: 'B', name: 'RICE', x: 0.35, y: 0.05, w: 0.22, h: 0.20, color: '30,140,70', baseAlpha: 0.20 },
  { id: 'C', name: 'VEGETABLES', x: 0.60, y: 0.08, w: 0.18, h: 0.18, color: '50,180,60', baseAlpha: 0.22 },
  { id: 'D', name: 'WHEAT', x: 0.05, y: 0.36, w: 0.32, h: 0.28, color: '180,150,30', baseAlpha: 0.18 },
  { id: 'E', name: 'ORCHARD', x: 0.40, y: 0.28, w: 0.25, h: 0.22, color: '80,140,30', baseAlpha: 0.15 },
  { id: 'F', name: 'COTTON', x: 0.68, y: 0.28, w: 0.25, h: 0.20, color: '200,200,160', baseAlpha: 0.10 },
  { id: 'G', name: 'LIVESTOCK', x: 0.10, y: 0.67, w: 0.40, h: 0.25, color: '120,180,80', baseAlpha: 0.12 },
  { id: 'H', name: 'SUGARCANE', x: 0.53, y: 0.52, w: 0.30, h: 0.22, color: '40,160,60', baseAlpha: 0.18 },
  { id: 'I', name: 'VEGETABLES', x: 0.72, y: 0.52, w: 0.20, h: 0.18, color: '50,180,60', baseAlpha: 0.22 },
];

const READOUTS = ["72% moisture", "31.2°C", "pH 6.8", "N: 42mg/kg", "P: 12mg/kg", "Health: 94", "Flow: 2.1 L/m", "Temp: 34°C"];

export default function FieldMap() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: false }); // Optimization
    if (!ctx) return;

    let w = canvas.width = window.innerWidth;
    let h = canvas.height = window.innerHeight;

    const handleResize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
      init();
    };
    window.addEventListener('resize', handleResize);

    // --- State Initialization ---
    let zonesState: any[] = [];
    let nodes: any[] = [];
    let irrigationLines: any[] = [];
    let flows: any[] = [];
    let drone = { x: 0, y: 0 };
    
    let lastFireTime = 0;
    
    function init() {
      // Init Zones
      zonesState = ZONES.map(z => ({
        ...z,
        phase: Math.random() * Math.PI * 2,
        period: 8000 + Math.random() * 6000 // 8-14s period
      }));

      // Init Nodes (3-4 per zone: corners and center)
      nodes = [];
      zonesState.forEach(z => {
        const zx = z.x * w;
        const zy = z.y * h;
        const zw = z.w * w;
        const zh = z.h * h;
        
        const positions = [
          { x: zx + zw * 0.1, y: zy + zh * 0.1 }, // Top-left ish
          { x: zx + zw * 0.9, y: zy + zh * 0.9 }, // Bottom-right ish
          { x: zx + zw * 0.5, y: zy + zh * 0.5 }, // Center
        ];
        if (Math.random() > 0.5) {
          positions.push({ x: zx + zw * 0.1, y: zy + zh * 0.9 }); // Bottom-left ish
        }

        positions.forEach(pos => {
          nodes.push({
            x: pos.x,
            y: pos.y,
            zoneId: z.id,
            isFiring: false,
            fireStartTime: 0,
            text: '',
            ringRadius: 5
          });
        });
      });

      // Init Irrigation Lines
      irrigationLines = [
        { type: 'h', pos: 0.15 },
        { type: 'h', pos: 0.32 },
        { type: 'h', pos: 0.50 },
        { type: 'h', pos: 0.75 },
        { type: 'v', pos: 0.20 },
        { type: 'v', pos: 0.40 },
        { type: 'v', pos: 0.65 },
        { type: 'v', pos: 0.85 },
      ];

      // Init Flows
      flows = [];
      for (let i = 0; i < 7; i++) {
        spawnFlow();
      }

      // Init Drone
      drone = { x: -50, y: Math.random() * h }; 
    }

    function spawnFlow() {
      const line = irrigationLines[Math.floor(Math.random() * irrigationLines.length)];
      let x, y, vx, vy;
      const speed = 0.8 + Math.random() * 0.7; // 0.8-1.5

      if (line.type === 'h') {
        y = line.pos * h;
        x = Math.random() > 0.5 ? -10 : w + 10;
        vx = x < 0 ? speed : -speed;
        vy = 0;
      } else {
        x = line.pos * w;
        y = Math.random() > 0.5 ? -10 : h + 10;
        vx = 0;
        vy = y < 0 ? speed : -speed;
      }

      flows.push({ x, y, vx, vy, lineType: line.type, active: true });
    }

    let animationFrameId: number;

    function draw(time: number) {
      if (!ctx) return;
      
      // Clear with slight ghost trail
      ctx.fillStyle = 'rgba(2,10,5,0.82)';
      ctx.fillRect(0, 0, w, h);

      // --- Draw Grid ---
      ctx.strokeStyle = 'rgba(32,201,151,0.04)';
      ctx.lineWidth = 0.5;
      ctx.beginPath();
      for (let x = 0; x <= w; x += 40) {
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
      }
      for (let y = 0; y <= h; y += 40) {
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
      }
      ctx.stroke();

      // --- Draw Zones ---
      zonesState.forEach(z => {
        const zx = z.x * w;
        const zy = z.y * h;
        const zw = z.w * w;
        const zh = z.h * h;

        // Pulse logic: 0.5x to 1.0x of baseAlpha
        const sine = Math.sin(time / z.period * Math.PI * 2 + z.phase); // -1 to 1
        const multiplier = 0.75 + (sine * 0.25); 
        const currentAlpha = z.baseAlpha * multiplier;

        // Fill
        ctx.fillStyle = `rgba(${z.color}, ${currentAlpha.toFixed(3)})`;
        ctx.fillRect(zx, zy, zw, zh);

        // Border
        ctx.strokeStyle = 'rgba(32,201,151,0.2)';
        ctx.lineWidth = 1;
        ctx.strokeRect(zx, zy, zw, zh);

        // Label
        ctx.fillStyle = 'rgba(32,201,151,0.35)';
        ctx.font = '10px monospace';
        ctx.fillText(`ZONE ${z.id} · ${z.name}`, zx + 8, zy + 16);
      });

      // --- Draw Irrigation Lines ---
      ctx.strokeStyle = 'rgba(30,100,200,0.08)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      irrigationLines.forEach(l => {
        if (l.type === 'h') {
          ctx.moveTo(0, l.pos * h);
          ctx.lineTo(w, l.pos * h);
        } else {
          ctx.moveTo(l.pos * w, 0);
          ctx.lineTo(l.pos * w, h);
        }
      });
      ctx.stroke();

      // --- Update and Draw Flows ---
      for (let i = flows.length - 1; i >= 0; i--) {
        const f = flows[i];
        f.x += f.vx;
        f.y += f.vy;

        // Draw Trail (gradient)
        const trailLen = 15;
        const endX = f.x - (f.vx > 0 ? trailLen : f.vx < 0 ? -trailLen : 0);
        const endY = f.y - (f.vy > 0 ? trailLen : f.vy < 0 ? -trailLen : 0);
        
        const grad = ctx.createLinearGradient(f.x, f.y, endX, endY);
        grad.addColorStop(0, 'rgba(80,160,255,0.4)');
        grad.addColorStop(1, 'rgba(80,160,255,0)');
        
        ctx.strokeStyle = grad;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(f.x, f.y);
        ctx.lineTo(endX, endY);
        ctx.stroke();

        // Draw Packet
        ctx.fillStyle = 'rgba(80,160,255,0.8)';
        ctx.beginPath();
        ctx.arc(f.x, f.y, 2, 0, Math.PI * 2); // 4px diameter = 2px radius
        ctx.fill();

        // Respawn if out of bounds
        if (f.x < -20 || f.x > w + 20 || f.y < -20 || f.y > h + 20) {
          flows.splice(i, 1);
          spawnFlow();
        }
      }

      // --- Sensor Firing Logic ---
      if (time - lastFireTime > 2000 + Math.random() * 2000) {
        lastFireTime = time;
        // Pick random non-firing node
        const availableNodes = nodes.filter(n => !n.isFiring);
        if (availableNodes.length > 0) {
          const node = availableNodes[Math.floor(Math.random() * availableNodes.length)];
          node.isFiring = true;
          node.fireStartTime = time;
          node.text = READOUTS[Math.floor(Math.random() * READOUTS.length)];
          node.ringRadius = 5;
        }
      }

      // --- Update and Draw Nodes ---
      nodes.forEach(n => {
        // Drone proximity check
        const dx = n.x - drone.x;
        const dy = n.y - drone.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const isScanned = dist < 60; // 60px radius for scan effect

        const baseAlpha = isScanned ? 1.0 : 0.4;
        const fillAlpha = isScanned ? 1.0 : 0.8;

        // Glow
        const radGrad = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, 12);
        radGrad.addColorStop(0, `rgba(32,201,151,${isScanned ? 0.6 : 0.3})`);
        radGrad.addColorStop(1, 'rgba(32,201,151,0)');
        ctx.fillStyle = radGrad;
        ctx.beginPath();
        ctx.arc(n.x, n.y, 12, 0, Math.PI * 2);
        ctx.fill();

        // Firing Animation
        if (n.isFiring) {
          const elapsed = time - n.fireStartTime;
          if (elapsed < 1500) {
            // Expand ring
            n.ringRadius = 5 + (elapsed / 1500) * 5; // 5 -> 10
            const ringAlpha = Math.max(0, 0.6 - (elapsed / 1500) * 0.6);
            ctx.strokeStyle = `rgba(32,201,151,${ringAlpha})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.arc(n.x, n.y, n.ringRadius, 0, Math.PI * 2);
            ctx.stroke();

            // Bright dot
            ctx.fillStyle = 'rgba(32,201,151,1)';
            ctx.beginPath();
            ctx.arc(n.x, n.y, 2.5, 0, Math.PI * 2);
            ctx.fill();

            // Label
            const textAlpha = Math.max(0, 0.7 - (elapsed / 1500) * 0.7);
            ctx.fillStyle = `rgba(32,201,151,${textAlpha})`;
            ctx.font = '9px monospace';
            ctx.fillText(n.text, n.x + 8, n.y - 8);
          } else {
            n.isFiring = false;
          }
        }

        // Idle Draw
        if (!n.isFiring || (time - n.fireStartTime >= 1500)) {
          ctx.strokeStyle = `rgba(32,201,151,${baseAlpha})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.arc(n.x, n.y, 5, 0, Math.PI * 2);
          ctx.stroke();

          ctx.fillStyle = `rgba(32,201,151,${fillAlpha})`;
          ctx.beginPath();
          ctx.arc(n.x, n.y, 2.5, 0, Math.PI * 2);
          ctx.fill();
        }
      });

      // --- Update and Draw Drone ---
      // Slow diagonal movement
      drone.x += w * 0.00025; // approx 60-70s to cross
      drone.y += h * 0.00015;

      if (drone.x > w + 20 || drone.y > h + 20) {
        // Reset drone to random edge
        if (Math.random() > 0.5) {
          drone.x = -20;
          drone.y = Math.random() * (h * 0.5); // Start higher up
        } else {
          drone.x = Math.random() * (w * 0.5); // Start further left
          drone.y = -20;
        }
      }

      // Draw Drone (Cross)
      ctx.strokeStyle = 'rgba(255,255,255,0.3)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(drone.x - 6, drone.y);
      ctx.lineTo(drone.x + 6, drone.y);
      ctx.moveTo(drone.x, drone.y - 6);
      ctx.lineTo(drone.x, drone.y + 6);
      ctx.stroke();

      animationFrameId = requestAnimationFrame(draw);
    }

    init();
    animationFrameId = requestAnimationFrame(draw);

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div style={{
      position: 'absolute',
      inset: 0,
      width: '100%',
      height: '100%',
      overflow: 'hidden',
      background: '#020a05',
    }}>
      <canvas
        ref={canvasRef}
        style={{
          display: 'block',
          width: '100%',
          height: '100%',
          transform: 'perspective(1400px) rotateX(14deg)',
          transformOrigin: 'center top',
        }}
      />
    </div>
  );
}
