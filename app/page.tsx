'use client';

import { useRef } from 'react';
import dynamic from 'next/dynamic';

// Static Imports
import Navbar from "@/components/ui/Navbar";
import Hero from "@/components/sections/Hero";
import StatsBar from "@/components/sections/StatsBar";
import Footer from "@/components/sections/Footer";

import { NAV_LINKS } from "@/lib/constants";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import SplitType from "split-type";

// Dynamically import heavy/interactive components so they only render on the client side
const FieldMap = dynamic(() => import('@/components/canvas/FieldMap'), { ssr: false });

const Services = dynamic(() => import('@/components/sections/Services'), { ssr: false });
const FarmDashboard = dynamic(() => import('@/components/sections/FarmDashboard'), { ssr: false });
const HowItWorks = dynamic(() => import('@/components/sections/HowItWorks'), { ssr: false });
const HarvestReports = dynamic(() => import('@/components/sections/HarvestReports'), { ssr: false });
const TechStack = dynamic(() => import('@/components/sections/TechStack'), { ssr: false });
const CtaSection = dynamic(() => import('@/components/sections/CtaSection'), { ssr: false });

export default function Home() {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(async () => {
    gsap.registerPlugin(ScrollTrigger);
    
    // 1. Services heading scramble (4 cards now, same approach)
    const servH2 = new SplitType('.services-heading', { types: 'chars' });
    gsap.from(servH2.chars, {
      opacity: 0, y: 40, rotateX: -70,
      stagger: { amount: 0.5, from: 'random' },
      duration: 0.5, ease: 'back.out(2)',
      scrollTrigger: { trigger: '.services-heading', start: 'top 76%', once: true }
    });

    // 2. Farm Dashboard: dramatic entrance
    gsap.fromTo('#smart-farm',
      { opacity: 0, y: 60, scale: 0.97 },
      { opacity: 1, y: 0, scale: 1, duration: 1.0, ease: 'power3.out',
        scrollTrigger: { trigger: '#smart-farm', start: 'top 72%', once: true }
      }
    );

    // 3. How it works steps: stagger rise
    gsap.utils.toArray('.how-step').forEach((el: any, i) => {
      gsap.fromTo(el,
        { opacity: 0, y: 50, rotateX: 15 },
        { opacity: 1, y: 0, rotateX: 0, duration: 0.85, ease: 'power3.out',
          delay: i * 0.15,
          scrollTrigger: { trigger: el, start: 'top 78%', once: true }
        }
      );
    });

    // 4. Harvest report cards: stagger from left
    gsap.utils.toArray('.field-report-card').forEach((card: any, i) => {
      gsap.fromTo(card,
        { opacity: 0, x: -48 },
        { opacity: 1, x: 0, duration: 0.75, ease: 'power3.out', delay: i * 0.1,
          scrollTrigger: { trigger: card, start: 'top 78%', once: true }
        }
      );
    });

    // 5. Stats counter animation
    document.querySelectorAll('.stat-value').forEach((el) => {
      const text = el.textContent || '';
      const num = parseFloat(text.replace(/[^0-9.]/g, ''));
      if (!isNaN(num) && text !== 'Real-Time') {
        gsap.fromTo(el, 
          { textContent: 0 },
          { textContent: num, duration: 2, ease: 'power2.out',
            snap: { textContent: num < 10 ? 0.1 : 1 },
            scrollTrigger: { trigger: el, start: 'top 75%', once: true }
          }
        );
      }
    });

    // 6. CTA section: stagger up
    gsap.fromTo('.cta-container > *',
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, stagger: 0.1, duration: 0.7, ease: 'power2.out',
        scrollTrigger: { trigger: '#contact', start: 'top 72%', once: true }
      }
    );

    // Fix layout shifts recalculating GSAP triggers
    const ro = new ResizeObserver(() => ScrollTrigger.refresh());
    if (container.current) ro.observe(container.current);

    return () => ro.disconnect();
  }, { scope: container });

  return (
    <main ref={container} style={{ background: 'transparent' }}>
      {/* Global Layer 0 — FieldMap Background */}
      <div style={{ position: 'fixed', inset: 0, zIndex: -1, pointerEvents: 'none' }}>
        <FieldMap />
      </div>

      {/* Global Layer 1 — Vignette */}
      <div
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 0,
          pointerEvents: 'none',
          background: 'radial-gradient(ellipse at 50% 40%, transparent 20%, rgba(5,3,20,0.8) 100%)',
        }}
      />

      <div style={{ position: 'relative', zIndex: 10 }}>
        <Navbar />

        <Hero />
        
        <div className="content-glass-sheet">
          <StatsBar />
          <Services />
          <FarmDashboard />
          <HowItWorks />
          <HarvestReports />
          <TechStack />
          <CtaSection />
          <Footer />
        </div>
      </div>
    </main>
  );
}
