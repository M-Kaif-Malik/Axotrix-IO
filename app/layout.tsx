import type { Metadata } from 'next';
import { Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';

const jakarta = Plus_Jakarta_Sans({ 
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  variable: '--font-jakarta',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Axotrix Systems — Precision Agriculture & Field Intelligence',
  description: 'Smart hardware integration, real-time telemetry, and embedded solutions for modern farming.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={jakarta.variable}>
      <body className="loaded" style={{ fontFamily: 'var(--font-jakarta, sans-serif)' }}>
        <div className="aurora-bg" />
        <div className="aurora-overlay" />
        
        <main className="relative z-10">
          {children}
        </main>
      </body>
    </html>
  );
}
