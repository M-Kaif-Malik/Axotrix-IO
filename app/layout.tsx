import type { Metadata } from 'next';
import { Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';

const jakarta = Plus_Jakarta_Sans({ 
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  variable: '--font-display',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Axotrix Systems — Connected Infrastructure & Edge Intelligence',
  description: 'Industrial IoT, smart infrastructure, environmental sensing, and hardware telemetry systems engineered for enterprise.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={jakarta.variable}>
      <body className="loaded" style={{ fontFamily: 'var(--font-display, sans-serif)' }}>
        <div className="aurora-bg" />
        <div className="aurora-overlay" />
        
        <main className="relative z-10">
          {children}
        </main>
      </body>
    </html>
  );
}
